/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import React, { useEffect, useRef, useState } from 'react';
import { FtlMsg } from 'fxa-react/lib/utils';
import { AttachedClient, useFtlMsgResolver } from '../../../models';
import DeviceIcon from '../ConnectedServices/DeviceIcon';
import FlowContainer from '../FlowContainer';
import ProgressBar from '../ProgressBar';
import LoadingSpinner, {
  SpinnerType,
} from 'fxa-react/components/LoadingSpinner';

/** A device name and every attached client with that name. */
export type SyncCapableDevice = Pick<
  AttachedClient,
  'name' | 'deviceType' | 'isCurrentSession'
> & { clients: AttachedClient[] };

export type FlowDeleteSyncDataDevicesProps = {
  devices: SyncCapableDevice[];
  localizedBackButtonTitle: string;
  localizedPageTitle: string;
  navigateBackward: () => void;
  onCancel: () => void;
  /** `signOutClients` is empty unless the user checked devices. */
  onConfirm: (signOutClients: AttachedClient[]) => void;
  /** Disables the buttons while the delete and sign-outs run. */
  isLoading?: boolean;
};

const DeviceName = ({
  name,
  isCurrentSession,
  id,
}: SyncCapableDevice & { id: string }) => {
  const ftlMsgResolver = useFtlMsgResolver();
  const deviceName =
    name ||
    ftlMsgResolver.getMsg('delete-sync-data-unknown-device', 'Unknown device');
  return isCurrentSession ? (
    <FtlMsg id="delete-sync-data-this-device" vars={{ deviceName }}>
      <span {...{ id }} className="flex-1 min-w-0 break-word">
        {`${deviceName} (this device)`}
      </span>
    </FtlMsg>
  ) : (
    <span {...{ id }} className="flex-1 min-w-0 break-word">
      {deviceName}
    </span>
  );
};

const deviceKey = ({ name }: SyncCapableDevice) => String(name);

const checkboxClassName =
  'w-4 h-4 shrink-0 cursor-pointer accent-blue-500 nova:accent-[var(--color-accent-primary)]';

export const FlowDeleteSyncDataDevices = ({
  devices,
  localizedBackButtonTitle,
  localizedPageTitle,
  navigateBackward,
  onCancel,
  onConfirm,
  isLoading = false,
}: FlowDeleteSyncDataDevicesProps) => {
  const ftlMsgResolver = useFtlMsgResolver();
  // Rows are keyed by name, which getSyncCapableDevices makes unique.
  const [selected, setSelected] = useState<Set<string>>(new Set());
  const headingRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => headingRef.current?.focus(), []);

  const toggleDevice = (device: SyncCapableDevice) =>
    setSelected((prev) => {
      const next = new Set(prev);
      if (!next.delete(deviceKey(device))) next.add(deviceKey(device));
      return next;
    });

  return (
    <FlowContainer
      title={ftlMsgResolver.getMsg('delete-sync-data-step-2', 'Step 2 of 2')}
      headTitle={localizedPageTitle}
      titleTag="p"
      titleAriaHidden
      onBackButtonClick={navigateBackward}
      {...{ localizedBackButtonTitle }}
    >
      <form
        className="w-full flex flex-col gap-4"
        onSubmit={(e) => {
          e.preventDefault();
          if (isLoading) return;
          onConfirm(
            devices
              .filter((d) => selected.has(deviceKey(d)))
              .flatMap((d) => d.clients)
          );
        }}
      >
        <ProgressBar currentStep={2} numberOfSteps={2} />

        <FtlMsg id="delete-sync-data-heading">
          <h1
            ref={headingRef}
            tabIndex={-1}
            className="font-heading text-xl focus:outline-none"
          >
            Delete synced data?
          </h1>
        </FtlMsg>

        <FtlMsg id="delete-sync-data-content">
          <p>
            This deletes your synced data from Mozilla’s servers, not your
            devices. If syncing is on, your data will sync back to Mozilla’s
            servers. Syncing will continue wherever you’re signed in.
          </p>
        </FtlMsg>

        {/* The legend names the group once, rather than describing every checkbox. */}
        <fieldset className="min-w-0">
          <legend className="mb-4">
            <FtlMsg id="delete-sync-data-sign-out-heading">
              <h2 className="font-semibold">Sign out to stop syncing data</h2>
            </FtlMsg>
          </legend>
          <ul
            className="border rounded-lg border-default nova:border-deemphasized nova:rounded-xl overflow-hidden"
            data-testid="delete-sync-data-device-list"
          >
            {devices.map((device, i) => {
              const checked = selected.has(deviceKey(device));
              const nameId = `delete-sync-data-device-name-${i}`;
              return (
                <li
                  key={deviceKey(device)}
                  className="border-t first:border-t-0 border-default nova:border-deemphasized"
                >
                  <label className="flex items-center gap-3 px-4 py-3 cursor-pointer">
                    <input
                      type="checkbox"
                      className={checkboxClassName}
                      checked={checked}
                      disabled={isLoading}
                      onChange={() => toggleDevice(device)}
                      aria-labelledby={nameId}
                      data-testid="delete-sync-data-sign-out-device"
                    />
                    <span
                      className="mono-icon flex shrink-0 text-default"
                      aria-hidden
                    >
                      <DeviceIcon
                        name={device.name}
                        deviceType={device.deviceType}
                        className="w-5 h-4"
                      />
                    </span>
                    {/* On phones "Sign out" drops under the name so the name gets the row's width. */}
                    <span className="flex flex-1 min-w-0 flex-col items-start gap-1 mobileLandscape:flex-row mobileLandscape:items-center mobileLandscape:gap-3">
                      <DeviceName {...device} id={nameId} />
                      {checked && (
                        <FtlMsg id="delete-sync-data-sign-out-badge">
                          <span
                            aria-hidden
                            className="shrink-0 text-deemphasized"
                          >
                            Sign out
                          </span>
                        </FtlMsg>
                      )}
                    </span>
                  </label>
                </li>
              );
            })}
          </ul>
        </fieldset>

        <div className="flex flex-wrap justify-end gap-3 mt-2">
          <FtlMsg id="delete-sync-data-cancel">
            <button
              type="button"
              className="cta-neutral cta-base-p"
              onClick={onCancel}
              disabled={isLoading}
              data-glean-id="delete_sync_data_cancel"
            >
              Cancel
            </button>
          </FtlMsg>
          <button
            type="submit"
            className="cta-caution cta-base-p inline-flex items-center justify-center gap-2"
            disabled={isLoading}
            aria-busy={isLoading}
            data-glean-id="delete_sync_data_submit"
            data-glean-type={`sign_out_${selected.size}`}
            data-testid="delete-sync-data-confirm"
          >
            <FtlMsg
              id={
                selected.size > 0
                  ? 'delete-sync-data-delete-and-sign-out'
                  : 'delete-sync-data-delete'
              }
            >
              <span>
                {selected.size > 0 ? 'Delete and sign out' : 'Delete'}
              </span>
            </FtlMsg>
            {isLoading && (
              <LoadingSpinner
                imageClassName="w-4 h-4 animate-spin"
                spinnerType={SpinnerType.White}
              />
            )}
          </button>
        </div>
      </form>
    </FlowContainer>
  );
};

export default FlowDeleteSyncDataDevices;
