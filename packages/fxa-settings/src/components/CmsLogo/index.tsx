/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import React, { useContext } from 'react';
import { ThemeContext } from '../../models/contexts/ThemeContext';

/**
 * Appends `#dark` to the logo URL in the dark app theme. A logo SVG can style
 * `:target` on an element with id="dark" to swap its colors; other logos
 * ignore the fragment.
 */
export const CmsLogoImage = ({
  src,
  alt,
  ...props
}: React.ImgHTMLAttributes<HTMLImageElement>) => {
  const isDark = useContext(ThemeContext)?.effectiveTheme === 'dark';
  return (
    <img src={isDark && src ? `${src}#dark` : src} {...{ alt }} {...props} />
  );
};

const CmsLogo = (opts: {
  isMobile: boolean;
  logoPosition: 'left' | 'center';
  logos: Array<
    | {
        logoUrl?: string;
        logoAltText?: string;
      }
    | undefined
  >;
}) => {
  const logo = opts.logos.find(
    (x) => x?.logoAltText != null && x?.logoUrl != null
  );
  return (
    <>
      {!opts.isMobile && logo && (
        <div
          className={`mb-4 ${opts.logoPosition === 'center' ? 'text-center' : 'text-left'}`}
        >
          <CmsLogoImage
            src={logo.logoUrl}
            alt={logo.logoAltText}
            className={`${
              opts.logoPosition === 'center'
                ? 'max-h-[160px] mx-auto'
                : 'max-h-[40px]'
            }`}
          />
        </div>
      )}
    </>
  );
};

export default CmsLogo;
