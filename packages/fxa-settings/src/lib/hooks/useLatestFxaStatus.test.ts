/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import { act, renderHook } from '@testing-library/react';
import firefox, { FirefoxCommand } from '../channels/firefox';
import { useLatestFxaStatus } from './useLatestFxaStatus';

const answerFxaStatus = (clientId: string) =>
  window.dispatchEvent(
    new CustomEvent('WebChannelMessageToContent', {
      detail: {
        id: 'account_updates',
        message: {
          command: FirefoxCommand.FxAStatus,
          data: { clientId, capabilities: { engines: [] } },
        },
      },
    })
  );

describe('useLatestFxaStatus', () => {
  afterEach(() => {
    firefox.latestFxaStatus = undefined;
  });

  it('is undefined before the browser answers', () => {
    const { result } = renderHook(() => useLatestFxaStatus());
    expect(result.current).toBeUndefined();
  });

  it('updates when an answer arrives after the first render', () => {
    const { result } = renderHook(() => useLatestFxaStatus());
    act(() => answerFxaStatus('5882386c6d801776'));
    expect(result.current).toEqual({
      clientId: '5882386c6d801776',
      capabilities: { engines: [] },
    });
  });
});
