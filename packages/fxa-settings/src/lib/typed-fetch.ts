/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

/** A Response whose json() resolves to the route's response DTO. */
export interface TypedResponse<T> extends Response {
  json(): Promise<T>;
}

/**
 * fetch for direct calls to auth-server and profile-server routes. Pass the
 * response type from @fxa/accounts/dto, imported with `import type`.
 */
export function typedFetch<T>(
  input: string | URL,
  init?: RequestInit
): Promise<TypedResponse<T>> {
  return fetch(input, init) as Promise<TypedResponse<T>>;
}
