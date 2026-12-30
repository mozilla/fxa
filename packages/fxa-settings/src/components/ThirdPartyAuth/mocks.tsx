/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import ThirdPartyAuth, { ThirdPartyAuthProps } from '.';
import { AppContext } from '../../models';
import { mockAppContext } from '../../models/mocks';
import { MemoryRouter } from 'react-router';
import { Config, getDefault } from '../../lib/config';

export const Subject = ({
  config,
  ...props
}: ThirdPartyAuthProps & { config?: Partial<Config> }) => {
  return (
    <AppContext.Provider
      value={mockAppContext({ config: { ...getDefault(), ...config } })}
    >
      <MemoryRouter>
        <ThirdPartyAuth {...props} />
      </MemoryRouter>
    </AppContext.Provider>
  );
};
