/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import React, { useCallback, useEffect, useState, useRef } from 'react';
import { useForm } from 'react-hook-form';
import Modal from '../Modal';
import InputText from '../../InputText';
import { useAccount, useAuthClient, useSession } from '../../../models';
import { Localized, useLocalization } from '@fluent/react';
import { AuthUiErrors } from 'fxa-settings/src/lib/auth-errors/auth-errors';
import { getErrorFtlId } from '../../../lib/error-utils';
import Banner from '../../Banner';

type ModalProps = {
  onDismiss: () => void;
  onError: (error: Error) => void;
  onCompleted?: () => void;
};

type FormData = {
  verificationCode: string;
};

export const ModalVerifySession = ({
  onDismiss,
  onError,
  onCompleted,
}: ModalProps) => {
  const session = useSession();
  const authClient = useAuthClient();
  const [errorText, setErrorText] = useState<string>();
  const hasSentVerificationCode = useRef(false);
  const account = useAccount();
  const primaryEmail = account.primaryEmail;
  const { l10n } = useLocalization();

  const { handleSubmit, register, formState } = useForm<FormData>({
    mode: 'all',
    defaultValues: {
      verificationCode: '',
    },
  });

  const verifySession = useCallback(
    async (code: string) => {
      try {
        await session.verifySession(code);
        onCompleted && onCompleted();
      } catch (e) {
        if (e.errno === AuthUiErrors.INVALID_EXPIRED_OTP_CODE.errno) {
          const errorText = l10n.getString(
            getErrorFtlId(e),
            null,
            AuthUiErrors.INVALID_EXPIRED_OTP_CODE.message
          );
          setErrorText(errorText);
        } else {
          onError(e);
        }
        return;
      }
    },
    [session, l10n, setErrorText, onError, onCompleted]
  );

  useEffect(() => {
    const getStatus = async () => {
      try {
        // Don't trust the cache for now, make an actual call.
        const status = await authClient.sessionStatus(session.token);
        if (status.details?.sessionVerified) {
          onCompleted && onCompleted();
          return;
        }

        if (!hasSentVerificationCode.current) {
          hasSentVerificationCode.current = true;
          await session.sendVerificationCode();
        }
      } catch (error: unknown) {
        const err = error as { errno?: number };
        if (err.errno === AuthUiErrors.THROTTLED.errno) {
          onError(error as unknown as Error);
          return;
        }
        setErrorText(
          l10n.getString(
            getErrorFtlId(err),
            null,
            'Something went wrong. Please try again later.'
          )
        );
      }
    };

    getStatus();
  }, [session, onCompleted, authClient, onError, l10n]);

  // Destructure formState in advance to avoid logical operator short-circuiting
  // causing the isValid field to be conditionally subscribed.
  const { isDirty, isValid } = formState;
  const buttonDisabled = !isDirty || !isValid || account.loading;

  return (
    !session.verified && (
      <Modal
        data-testid="modal-verify-session"
        descId="modal-verify-session-desc"
        headerId="modal-verify-session-header"
        hasButtons={false}
        onDismiss={onDismiss}
      >
        <form
          onSubmit={handleSubmit(({ verificationCode }) => {
            verifySession(verificationCode.trim());
          })}
        >
          <Localized id="mvs-verify-your-email-2">
            <h2
              id="modal-verify-session-header-2"
              className="font-heading text-xl text-center"
              data-testid="modal-verify-session-header"
            >
              Confirm your email
            </h2>
          </Localized>

          <Localized
            id="mvs-enter-verification-code-desc-2"
            vars={{ email: primaryEmail.email }}
            elems={{
              email: <span className="font-bold"></span>,
            }}
          >
            <p
              id="modal-verify-session-desc-2"
              data-testid="modal-verify-session-desc"
              className="my-6 text-center"
            >
              Please enter the confirmation code that was sent to{' '}
              <span className="font-bold">{primaryEmail.email}</span> within 5
              minutes.
            </p>
          </Localized>

          <div className="mt-4 mb-6">
            {errorText && (
              <Banner
                type="error"
                bannerId="verify-session-code-error"
                content={{ localizedHeading: errorText }}
              />
            )}
            <InputText
              label={l10n.getString(
                'mvs-enter-verification-code-2',
                null,
                'Enter your confirmation code'
              )}
              onChange={() => {
                if (errorText) {
                  setErrorText(undefined);
                }
              }}
              registration={register('verificationCode', {
                required: true,
                pattern: /^\s*[0-9]{6}\s*$/,
              })}
              prefixDataTestId="verification-code"
              ariaDescribedBy={
                errorText ? 'verify-session-code-error' : undefined
              }
              {...{ errorText }}
            ></InputText>
          </div>

          <div className="flex justify-center mx-auto max-w-64">
            <Localized id="msv-cancel-button">
              <button
                type="button"
                className="cta-neutral cta-base-p mx-2 flex-1"
                data-testid="modal-verify-session-cancel"
                onClick={() => onDismiss()}
              >
                Cancel
              </button>
            </Localized>
            <Localized id="msv-submit-button-2">
              <button
                type="submit"
                className="cta-primary cta-base-p mx-2 flex-1"
                data-testid="modal-verify-session-submit"
                disabled={buttonDisabled}
              >
                Confirm
              </button>
            </Localized>
          </div>
        </form>
      </Modal>
    )
  );
};

export default ModalVerifySession;
