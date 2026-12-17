/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import { getStoredTheme, setStoredTheme } from './theme-storage';

describe('theme-storage', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it('returns system when localStorage is unavailable', () => {
    jest.isolateModules(() => {
      jest.doMock('./storage', () => ({
        __esModule: true,
        default: {
          factory: () => ({
            get: () => {
              throw new Error('localStorage is disabled');
            },
            set: jest.fn(),
          }),
        },
      }));

      const { getStoredTheme } = require('./theme-storage');
      expect(getStoredTheme()).toBe('system');
    });
  });

  it('does not throw on setStoredTheme when localStorage is unavailable', () => {
    jest.isolateModules(() => {
      jest.doMock('./storage', () => ({
        __esModule: true,
        default: {
          factory: () => ({
            get: jest.fn(),
            set: () => {
              throw new Error('localStorage is disabled');
            },
          }),
        },
      }));

      const { setStoredTheme } = require('./theme-storage');
      expect(() => setStoredTheme('dark')).not.toThrow();
    });
  });

  it('treats the dark mode notice as seen when storage falls back to memory', () => {
    jest.isolateModules(() => {
      jest.doMock('./storage', () => ({
        __esModule: true,
        default: {
          factory: () => ({
            get: () => undefined,
            set: jest.fn(),
            isNull: () => true,
          }),
        },
      }));

      const { hasSeenDarkModeNotice } = require('./theme-storage');
      expect(hasSeenDarkModeNotice()).toBe(true);
    });
  });

  it('round-trips a stored theme', () => {
    setStoredTheme('dark');
    expect(getStoredTheme()).toBe('dark');
  });

  it('returns system for unknown stored values', () => {
    expect(getStoredTheme()).toBe('system');
  });

  describe('under the Nova theme', () => {
    beforeEach(() => {
      document.documentElement.dataset.theme = 'nova';
    });

    afterEach(() => {
      delete document.documentElement.dataset.theme;
    });

    it('returns system when nothing is stored', () => {
      expect(getStoredTheme()).toBe('system');
    });

    it('returns the stored theme over the system default', () => {
      setStoredTheme('dark');
      expect(getStoredTheme()).toBe('dark');
    });

    it('returns system when localStorage is unavailable', () => {
      jest.isolateModules(() => {
        jest.doMock('./storage', () => ({
          __esModule: true,
          default: {
            factory: () => ({
              get: () => {
                throw new Error('localStorage is disabled');
              },
              set: jest.fn(),
            }),
          },
        }));

        const { getStoredTheme } = require('./theme-storage');
        expect(getStoredTheme()).toBe('system');
      });
    });
  });
});
