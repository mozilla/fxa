import conf from './config.ts';

import crypto from 'crypto';
import querystring from 'querystring';
import { verifyJwt } from './lib/verify-jwt.ts';
import type { Next, Req, Res } from './lib/express.ts';

const config = conf.getProperties();

// The issuer's discovery document.
type IssuerConfig = Record<string, any>;
type Params = Record<string, any>;
type FlowOptions = { acrValues?: string; prompt?: string; max_age?: number };

// oauth flows are stored in memory
var oauthFlows: Record<string, { params: Params; config: IssuerConfig }> = {};

// construct a redirect URL
function toQueryString(obj: Params) {
  return '?' + querystring.stringify(obj);
}

function verifyIdToken(oauthConfig: IssuerConfig, token: string) {
  return verifyJwt(oauthConfig.jwks_uri, token).then(function (claims) {
    if (claims.aud !== config.client_id) {
      throw new Error('unexpected id_token audience: ' + claims.aud);
    }
    if (claims.iss !== oauthConfig.issuer) {
      throw new Error('unexpected id_token issuer: ' + claims.iss);
    }
    return claims;
  });
}

async function setupOAuthFlow(
  req: Req,
  action: string | null,
  options: FlowOptions = {},
  // On an error, the callback gets no params and no config.
  cb: (err: unknown, params?: any, oauthConfig?: any) => unknown
) {
  var params: Params = {
    access_type: 'offline',
    client_id: config.client_id,
    pkce_client_id: config.pkce_client_id,
    redirect_uri: config.redirect_uri,
    scope: config.scopes,
  };
  if (action) {
    params.action = action;
  }
  if (options.acrValues) {
    params.acr_values = options.acrValues;
  }
  if (options.prompt) {
    params.prompt = options.prompt;
  }
  if ((options.max_age as number) >= 0) {
    params.max_age = options.max_age;
  }

  var r, body;
  try {
    r = await fetch(config.issuer_uri + '/.well-known/openid-configuration');
    body = await r.text();
  } catch (err) {
    return cb(err);
  }
  if (r.status >= 400) {
    return cb('Config lookup error: ' + body);
  }
  // Named to avoid shadowing the module's own `config`, which is read above.
  var issuerConfig;
  try {
    issuerConfig = JSON.parse(body);
  } catch (err) {
    return cb(err);
  }

  // eslint-disable-next-line fxa/async-crypto-random
  params.state = crypto.randomBytes(32).toString('hex');
  req.session.state = params.state;
  oauthFlows[params.state] = { params: params, config: issuerConfig };

  // Clear stale profile-AAL2 enforcement so an abandoned flow can't leak.
  req.session.profileAal2Required = null;
  req.session.profileAal2Bounced = null;

  return cb(
    null,
    {
      ...params,
      // propagate query parameters out to the request, overriding
      // the default values. This is used by the functional tests
      // to, e.g., override the client_id or propagate an email.
      ...req.query,
    },
    issuerConfig
  );
}

function redirectUrl(params: Params, oauthConfig: IssuerConfig) {
  return oauthConfig.authorization_endpoint + toQueryString(params);
}

export default function (
  // The Express types make the session optional, so routes take the app untyped.
  app: any,
  db: unknown,
  checkAuth: (req: Req, res: Res, next: Next) => void
) {
  // begin a new oauth log in flow
  app.get('/api/login', function (req: Req, res: Res) {
    setupOAuthFlow(req, 'signin', {}, function (err, params, oauthConfig) {
      if (err) {
        return res.status(400).send(err);
      }
      return res.redirect(redirectUrl(params, oauthConfig));
    });
  });

  // begin a new oauth sign up flow
  app.get('/api/signup', function (req: Req, res: Res) {
    setupOAuthFlow(req, 'signup', {}, function (err, params, oauthConfig) {
      if (err) {
        return res.status(400).send(err);
      }
      return res.redirect(redirectUrl(params, oauthConfig));
    });
  });

  // let the content server choose the flow
  app.get('/api/best_choice', function (req: Req, res: Res) {
    setupOAuthFlow(req, null, {}, function (err, params, oauthConfig) {
      if (err) {
        return res.status(400).send(err);
      }
      return res.redirect(redirectUrl(params, oauthConfig));
    });
  });

  // begin a new oauth email-first flow
  app.get('/api/email_first', function (req: Req, res: Res) {
    setupOAuthFlow(req, 'email', {}, function (err, params, oauthConfig) {
      if (err) {
        return res.status(400).send(err);
      }
      return res.redirect(redirectUrl(params, oauthConfig));
    });
  });

  app.get('/api/two_step_authentication', function (req: Req, res: Res) {
    setupOAuthFlow(
      req,
      'email',
      { acrValues: 'AAL2' },
      function (err, params, oauthConfig) {
        if (err) {
          return res.status(400).send(err);
        }
        return res.redirect(redirectUrl(params, oauthConfig));
      }
    );
  });

  // AMO-style enforcement: session AAL2 plus a post-grant
  // profile.twoFactorAuthentication check. Passkey-only accounts satisfy
  // session AAL2 but not profile AAL2, so the RP bounces back unless the
  // FxA-side divert to /inline_totp_setup runs.
  app.get('/api/profile_aal2', function (req: Req, res: Res) {
    const wasBounced = !!req.session.profileAal2Bounced;
    const opts: FlowOptions = { acrValues: 'AAL2' };
    if (wasBounced) {
      // Skip the cached-session short-circuit so the divert can re-run.
      opts.prompt = 'login';
      opts.max_age = 0;
    }
    setupOAuthFlow(req, 'email', opts, function (err, params, oauthConfig) {
      if (err) {
        return res.status(400).send(err);
      }
      req.session.profileAal2Required = true;
      // Restore the bounce flag that setupOAuthFlow cleared, to cap at one pass.
      req.session.profileAal2Bounced = wasBounced;
      return res.redirect(redirectUrl(params, oauthConfig));
    });
  });

  // begin a force auth flow
  app.get('/api/force_auth', function (req: Req, res: Res) {
    setupOAuthFlow(req, 'force_auth', {}, function (err, params, oauthConfig) {
      if (err) {
        return res.status(400).send(err);
      }
      return res.redirect(redirectUrl(params, oauthConfig));
    });
  });

  app.get('/api/prompt_none', function (req: Req, res: Res) {
    setupOAuthFlow(
      req,
      null,
      { prompt: 'none' },
      function (err, params, oauthConfig) {
        if (err) {
          return res.status(400).send(err);
        }
        // If there is an email specified on the query params,
        // save it in case FxA returns an error code saying
        // the user needs to authenticate. FxA will be
        // re-opened with the email in the query params
        // and asked to sign in as that user.
        req.session.requestedLoginHint =
          req.query.email || req.query.login_hint;
        return res.redirect(redirectUrl(params, oauthConfig));
      }
    );
  });

  // RFC 9470 step-up: re-authorize an already signed-in session at AAL2 with a
  // freshness bound. Passes no `action`, so the cached FxA session is reused instead of
  // going back through email-first, and no `prompt=login`, so step-up never asks for a
  // password. The user still confirms on the signin page — there is no `prompt=none` —
  // and is challenged for a second factor only when `max_age` says it is stale. See the
  // README for how `max_age` behaves and how to drive it.
  //
  // Gated on checkAuth, unlike the sign-in routes above: without a session there is
  // nothing to step up, and an unguarded direct hit would start a cold AAL2 sign-in.
  app.get('/api/step_up', checkAuth, function (req: Req, res: Res) {
    setupOAuthFlow(
      req,
      null,
      { acrValues: 'AAL2', max_age: config.step_up_max_age },
      function (err, params, oauthConfig) {
        if (err) {
          // Logged rather than returned: these errors come from fetching the
          // discovery document, so they carry internal URLs.
          console.log('step_up', err);
          return res.status(400).send('could not start the step-up flow');
        }
        return res.redirect(redirectUrl(params, oauthConfig));
      }
    );
  });

  app.get('/api/prompt_login', function (req: Req, res: Res) {
    setupOAuthFlow(
      req,
      null,
      { prompt: 'login', max_age: 0 },
      function (err, params, oauthConfig) {
        console.log('login', err, params, oauthConfig);

        if (err) {
          console.log('err', err);
          return res.status(400).send(err);
        }
        return res.redirect(redirectUrl(params, oauthConfig));
      }
    );
  });

  app.get('/api/oauth', async function (req: Req, res: Res) {
    var state = req.query.state as string;
    var code = req.query.code;

    if (
      req.query.error === 'account_selection_required' ||
      req.query.error === 'interaction_required' ||
      req.query.error === 'login_required'
    ) {
      // TODO - we should really check req.session.state too.
      let redirectURI = '/api/email_first';
      const email = req.session.requestedLoginHint;
      if (email) {
        redirectURI += `?login_hint=${encodeURIComponent(email)}`;
        delete req.session.requestedLoginHint;
      }
      return res.redirect(redirectURI);
    } else if (req.query.error) {
      // Plain text, so a reflected error value cannot run as script.
      return res
        .status(400)
        .set('Content-Type', 'text/plain')
        .send(req.query.error);
    }

    // If this wasn't already done above, do it now.
    delete req.session.requestedLoginHint;

    // state should exists in our set of active flows and the user should
    // have a cookie with that state
    if (code && state && state in oauthFlows && state === req.session.state) {
      var oauthConfig = oauthFlows[state].config;
      delete oauthFlows[state];
      delete req.session.state;

      var r, body;
      try {
        r = await fetch(oauthConfig.token_endpoint, {
          method: 'POST',
          headers: {
            'content-type': 'application/json',
          },
          body: JSON.stringify({
            code: code,
            client_id: config.client_id,
            client_secret: config.client_secret,
          }),
        });
        // Tolerate a non-JSON body so an error page is reported as-is
        // rather than throwing here.
        var text = await r.text();
        try {
          body = JSON.parse(text);
        } catch (e) {
          body = text;
        }
      } catch (err) {
        return res.status(r ? r.status : 400).send(err);
      }

      console.log(body); //eslint-disable-line no-console
      if (r.status >= 400) {
        return res.status(r.status).send(body);
      }

      req.session.scopes = body.scopes;
      req.session.token_type = body.token_type;
      req.session.keys_jwe = body.keys_jwe;
      var token = (req.session.token = body.access_token);
      var id_token = body.id_token;
      // Only issued because setupOAuthFlow requests access_type=offline. Kept so
      // /api/refresh_token can exchange it for a fresh access token.
      req.session.refresh_token = body.refresh_token;

      try {
        // Verify signature and extract claims from id_token
        var claims = await verifyIdToken(oauthConfig, id_token);
        req.session.uid = claims.sub;
        req.session.amr = claims.amr;
        req.session.acr = claims.acr;
        // auth_time is the authentication event in seconds since the epoch. It
        // advances on every second-factor challenge, so it — not acr — is what
        // shows whether a step-up actually re-authenticated the user.
        req.session.auth_time = claims.auth_time;

        // Fetch additional profile data.
        var profileRes = await fetch(oauthConfig.userinfo_endpoint, {
          headers: {
            Authorization: 'Bearer ' + token,
          },
        });
        var profileBody = await profileRes.text();
        console.log(profileBody); //eslint-disable-line no-console
        if (profileRes.status >= 400) {
          return res.status(profileRes.status).send(profileBody);
        }

        var profile = JSON.parse(profileBody);
        var accountAal2 = !!profile.twoFactorAuthentication;

        // Passkey-only account with required profile AAL2: bounce
        // once to FxA to force TOTP enrolment. The bounced flag
        // caps it at one pass if the FxA divert is broken.
        if (
          req.session.profileAal2Required &&
          !accountAal2 &&
          !req.session.profileAal2Bounced
        ) {
          req.session.profileAal2Bounced = true;
          return res.redirect('/api/profile_aal2');
        }

        req.session.email = profile.email;
        req.session.subscriptions = profile.subscriptions;
        req.session.account_aal2 = accountAal2;
        req.session.profileAal2Required = null;
        req.session.profileAal2Bounced = null;

        // ensure the redirect goes to the correct place for either
        // the redirect or iframe OAuth flows.
        var referrer = req.get('referrer') || '';
        var isIframe = referrer.indexOf('/iframe') > -1;
        if (isIframe) {
          res.redirect('/iframe');
        } else {
          res.redirect('/');
        }
      } catch (err) {
        if (err.message === 'malformed') {
          return res
            .status(400)
            .send(
              'Error: Client secret mismatch, please verify secret or obtain from an Admin.'
            );
        }
        return res.status(400).send(err);
      }
    } else if (req.session.email) {
      // already logged in
      res.redirect('/');
    } else {
      var msg = 'Bad request ';
      if (!code) {
        msg += ' - missing code';
      }

      if (!state) {
        msg += ' - missing state';
      } else if (!oauthFlows[state]) {
        msg += ' - unknown state';
      } else if (state !== req.session.state) {
        msg += " - state cookie doesn't match";
      }

      res.status(400).send(msg);
    }
  });
}
