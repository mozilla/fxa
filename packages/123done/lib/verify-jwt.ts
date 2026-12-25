import { JWTool } from './jwtool.ts';

export async function verifyJwt(jku: string, token: string) {
  const verifier = new JWTool([jku]);
  // Little bit of a hack to find a default kid.
  await verifier.fetch(jku, undefined as unknown as string).catch(function () {
    /* that preloaded the keyset, ignore inevitable failure */
  });
  const defaults: { jku: string; kid?: string } = { jku };
  const kids = Object.keys(verifier.jwkSets[jku]);
  if (kids.length === 1) {
    defaults.kid = kids[0];
  }
  return verifier.verify(token, defaults);
}
