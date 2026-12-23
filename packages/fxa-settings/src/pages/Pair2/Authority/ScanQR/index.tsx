/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import React from 'react';
import { FtlMsg } from 'fxa-react/lib/utils';
import LinkExternal from 'fxa-react/components/LinkExternal';
import AppLayout from '../../../../components/AppLayout';
import QRCode from '../../../../components/QRCode';
import { QrPhoneFrameImage } from '../../../../components/images';
import { useFtlMsgResolver } from '../../../../models';
import { Constants } from '../../../../lib/constants';
import firefoxLogo from '../../../Pair/Index/firefox-logo-bw.svg';

export type ScanQRProps = {
  /**
   * The string encoded into the QR code. Required so that routing this card
   * cannot leave it showing a QR that scans to nothing — generating the
   * pairing value lands with the flow wiring, and this card only renders it.
   */
  qrCodeValue?: string;
  /** Leaves the pairing flow without scanning. */
  onSkip?: () => void;
};

/**
 * The desktop screen that shows the pairing QR code. The user scans it with
 * their phone or tablet to start syncing. Pairing is one of several promos a
 * sync sign-in can land on, so the card is followed by a way out of the flow
 * alongside the link to other ways to sign in on mobile.
 */
const ScanQR = ({ qrCodeValue, onSkip }: ScanQRProps) => {
  const ftlMsgResolver = useFtlMsgResolver();
  // `QRCode` takes a plain string, so this is the one label on the card that
  // cannot be resolved with `FtlMsg`.
  const localizedQrCodeLabel = ftlMsgResolver.getMsg(
    'pair2-authority-scan-qr-code-aria-label',
    'QR code to connect your mobile device'
  );

  const localizedPageTitle = ftlMsgResolver.getMsg(
    'pair2-authority-scan-qr-page-title',
    'Scan to connect your mobile device'
  );

  return (
    // The card is rendered here rather than by `AppLayout` so the skip button
    // can sit below it: inside, the artwork is flush with the card's bottom
    // edge and leaves no room.
    <AppLayout title={localizedPageTitle} wrapInCard={false}>
      <div className="card text-center mobileLandscape:my-4">
        <FtlMsg id="pair2-authority-scan-qr-heading">
          <h1 className="card-header">Scan to connect your mobile device</h1>
        </FtlMsg>
        <FtlMsg id="pair2-authority-scan-qr-instruction">
          <p className="mt-1 text-base">
            Scan the QR code with your phone or tablet to sync your Firefox
            bookmarks, tabs, and more.
          </p>
        </FtlMsg>

        {/* The artwork sits flush to the card's left, right and bottom edges
            rather than inside its padding. It carries its own 480x346 aspect
            ratio, so it — and the layers positioned over it as a percentage of
            it — scale as one with the card. */}
        <div className="relative -mx-6 -mb-8 mt-6 mobileLandscape:-mx-8 mobileLandscape:-mb-9">
          <QrPhoneFrameImage className="h-auto w-full" />

          {/* Stacked onto the phone's blank screen, which the artwork
              deliberately leaves empty. `top` is where that screen starts.
              The screen is dark in the dark artwork, so the link lightens
              with it; the QR code keeps its own white quiet zone. */}
          <div className="absolute inset-x-0 top-[26.9%] flex flex-col items-center">
            {/* `border-none` drops the outline `QRCode` draws by default: in
                this composite the code sits bare on the phone's screen. The
                `[&_svg]` rules make the generated QR fluid so it tracks the
                frame around it — without them it would render at a fixed pixel
                size and drift out of the phone as the card resizes. `QRCode`'s
                own `p-4` stays a fixed quiet zone, which only ever grows in
                proportion as the card narrows. */}
            {/* `data-testid` scopes the functional tests' screenshot to the
                quiet zone as well as the code, which a QR decoder needs. */}
            <div className="w-[41%]" data-testid="pairing-qr">
              <QRCode
                value={qrCodeValue ?? ''}
                loading={!qrCodeValue}
                localizedLabel={localizedQrCodeLabel}
                logoSrc={firefoxLogo}
                className="w-full border-none [&_svg]:h-auto [&_svg]:w-full"
              />
            </div>

            {/* `FtlMsg` wraps the text rather than the link so the localized
                string does not absorb the "opens in new window" note that
                `LinkExternal` appends for screen readers. */}
            {/* The phone's screen is about half the artwork wide, so the link
                is capped just inside it: longer translations wrap onto a
                second line on the screen rather than running past the bezel.
                The overlay leaves room for two lines above the artwork's
                bottom edge. */}
            <LinkExternal
              href={Constants.PAIR_WITHOUT_QR_SUMO_URL}
              className="mt-2 max-w-[46%] rounded-sm text-sm text-grey-900 underline focus-visible-default hover:text-grey-700 dark:text-grey-10 dark:hover:text-grey-100"
              gleanDataAttrs={{ id: 'dtm_desktop_qr_help' }}
            >
              <FtlMsg id="pair2-authority-scan-qr-other-ways-link">
                Other ways to sign in
              </FtlMsg>
            </LinkExternal>
          </div>
        </div>
      </div>

      {/* Below `mobileLandscape` the card is transparent and has no bottom
          margin, so the gap to the artwork is set here. */}
      <div className="mb-6 mt-6 flex justify-center mobileLandscape:mt-0">
        <FtlMsg id="pair2-authority-scan-qr-skip-button">
          <button
            type="button"
            onClick={onSkip}
            className="cta-neutral min-h-8 w-auto px-5 py-1 text-xs"
          >
            Skip for now
          </button>
        </FtlMsg>
      </div>
    </AppLayout>
  );
};

export default ScanQR;
