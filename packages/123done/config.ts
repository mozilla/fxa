import fs from 'fs';
import path from 'path';
import convict from 'convict';
import formats from 'convict-format-with-validator';
convict.addFormats(formats);

const conf = convict({
  client_id: {
    doc: 'Oauth client id',
    default: 'dcdb5ae7add825d2',
    format: String,
    env: 'CLIENT_ID',
  },
  client_secret: {
    doc: 'Oauth client secret',
    default: '',
    format: String,
    env: 'CLIENT_SECRET_123DONE',
  },
  redirect_uri: {
    doc: 'Oauth client redirect',
    default: 'http://localhost:8080/api/oauth',
    format: 'url',
    env: 'REDIRECT_URI',
  },
  issuer_uri: {
    doc: 'Oauth client issuer uri',
    default: 'http://localhost:3030',
    format: 'url',
    env: 'ISSUER_URI',
  },
  scopes: {
    doc: 'Oauth client requesting scopes',
    default: 'profile openid',
    format: String,
    env: 'SCOPES',
  },
  pkce_client_id: {
    doc: 'Oauth pkce client id',
    default: '38a6b9b3a65a1871',
    format: String,
    env: 'PKCE_CLIENT_ID',
  },
  pkce_redirect_uri: {
    doc: 'Oauth pkce client id',
    default: 'http://localhost:8080/?oauth_pkce_redirect=1',
    format: 'url',
    env: 'PKCE_REDIRECT_URI',
  },
  cookie_secret: {
    doc: 'Cookie secret',
    default: 'define a real secret, please',
    format: String,
    env: 'COOKIE_SECRET',
  },
  cookie_name: {
    doc: 'Cookie name',
    default: '123done',
    format: String,
    env: 'COOKIE_NAME',
  },
  port: {
    doc: 'Port to run service',
    default: 8080,
    format: Number,
    env: 'PORT',
  },
  untrusted: {
    doc: 'Is this instance the untrusted OAuth client (321done)?',
    default: false,
    format: Boolean,
    env: 'UNTRUSTED',
  },
  webhook_jwks_uri: {
    doc: 'JWKS used to verify event-broker webhook tokens. Defaults to the issuer jwks_uri when empty. Setting it skips the webhook iss check.',
    default: '',
    format: String,
    env: 'WEBHOOK_JWKS_URI',
  },
  step_up_max_age: {
    doc: 'Default max_age (seconds) requested by the step-up auth flow',
    default: 300,
    format: 'nat',
    env: 'STEP_UP_MAX_AGE',
  },
});

const configTarget = process.env.CONFIG_123DONE || './config.json';
const configFile = path.resolve(import.meta.dirname, configTarget);
const secretsFile = path.resolve(import.meta.dirname, './secrets.json');
// Convict lets a later file override an earlier one, so the per-instance config
// wins over the shared secrets file. Each client needs its own secret.
const file = [secretsFile, configFile].filter(fs.existsSync);
conf.loadFile(file);

conf.validate();

export default conf;
