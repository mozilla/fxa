/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import React, { useCallback, useId, useRef, useState } from 'react';
import { useForm } from 'react-hook-form';
import classNames from 'classnames';
import { Passkey } from 'fxa-auth-client/browser';
import { useAlertBar, useAccount, useFtlMsgResolver } from '../../../models';
import { isAuthUiError } from '../../../lib/auth-errors/auth-errors';
import { getLocalizedErrorMessage } from '../../../lib/error-utils';
import { DISPLAY_SAFE_UNICODE_WITH_NON_BMP } from '../../../constants';
import { MfaGuard } from '../MfaGuard';
import {
  useFocusOnTriggeringElementOnClose,
  useMfaErrorHandler,
} from '../../../lib/hooks';
import { MfaReason } from '../../../lib/types';
import InputText from '../../InputText';
import { Banner } from '../../Banner';
import {
  AlertFullIcon as AlertIcon,
  BackupCodesDisabledIcon,
  BackupCodesIcon,
  BackupRecoverySmsDisabledIcon,
  BackupRecoverySmsIcon,
  CheckmarkGreenIcon,
  EditIcon,
  LightbulbIcon,
  PasskeyIcon,
} from '../../Icons';
import {
  FtlMsg,
  getLocalizedDate,
  LocalizedDateOptions,
} from 'fxa-react/lib/utils';
import { ButtonIconTrash } from '../ButtonIcon';
import LinkExternal, {
  LinkExternalProps,
} from 'fxa-react/components/LinkExternal';
import { useBooleanState } from 'fxa-react/lib/hooks';
import Modal from '../Modal';
import GleanMetrics from '../../../lib/glean';
import { useGleanView } from '../../../lib/glean/useGleanView';

type SubRowProps = {
  ctaMessage?: string;
  onCtaClick?: () => void;
  ctaGleanId?: string;
  ctaTestId?: string;
  icon: React.ReactNode;
  idPrefix: string;
  statusIcon?: 'checkmark' | 'alert';
  border?: boolean;
  localizedRowTitle: string;
  // When provided, replaces the default row-title text — lets a consumer render
  // its own title area (e.g. the passkey row's inline rename control).
  rowTitleContent?: React.ReactNode;
  localizedDeleteIconTitle?: string;
  localizedDeleteIconLabel?: string;
  deleteButtonFtlId?: string;
  deleteButtonDescribedBy?: string;
  message?: React.ReactNode;
  onDeleteClick?: React.MouseEventHandler<HTMLButtonElement>;
  localizedDescription?: React.ReactNode;
  localizedInfoMessage?: string;
  linkExternalProps?: LinkExternalProps;
  deleteGleanId?: string;
};

export type BackupPhoneSubRowProps = Pick<
  SubRowProps,
  'onCtaClick' | 'onDeleteClick'
> & {
  phoneNumber?: string;
  showDescription?: boolean;
};

const SubRow = ({
  ctaGleanId,
  ctaMessage,
  ctaTestId,
  icon,
  idPrefix,
  statusIcon = undefined,
  border = true,
  localizedDescription,
  localizedInfoMessage,
  message,
  onCtaClick,
  onDeleteClick,
  localizedRowTitle,
  rowTitleContent,
  localizedDeleteIconTitle,
  localizedDeleteIconLabel,
  deleteButtonFtlId = 'tfa-row-backup-phone-delete-button',
  deleteButtonDescribedBy,
  linkExternalProps,
  deleteGleanId,
}: SubRowProps) => {
  const StatusIcon = () => (
    <span className="grow-0 shrink-0 ">
      {statusIcon === 'checkmark' ? (
        <CheckmarkGreenIcon className="mt-1 nova:mt-0" mode="enabled" />
      ) : statusIcon === 'alert' ? (
        <AlertIcon className="m-0" mode="attention" />
      ) : null}
    </span>
  );

  const ExtraInfoLink = () => {
    return linkExternalProps ? (
      <LinkExternal
        href={linkExternalProps.href}
        className="link-blue block"
        gleanDataAttrs={linkExternalProps.gleanDataAttrs}
      >
        {linkExternalProps.children}
      </LinkExternal>
    ) : null;
  };

  return (
    <div
      className={classNames(
        'flex flex-col w-full max-w-full mt-4 px-4 py-3 @mobileLandscape/unitRow:rounded-lg border items-start text-sm gap-2',
        {
          'bg-grey-10 dark:bg-grey-700 border-transparent': !border,
          'bg-box border-grey-100 dark:border-grey-500 nova:border-divider':
            border,
        }
      )}
    >
      <div
        className={classNames(
          'flex flex-col @mobileLandscape/unitRow:flex-row w-full max-w-full items-start text-sm gap-4'
        )}
        data-testid={`${idPrefix}-sub-row`}
      >
        <div className="flex flex-row justify-between flex-1 flex-wrap items-center">
          <div className="flex items-center gap-2">
            <div className="grow-0 shrink-0">{icon}</div>
            {rowTitleContent ?? (
              <p className="font-semibold">{localizedRowTitle}</p>
            )}
          </div>
          <div>
            <div
              className="flex items-center gap-1 nova:gap-2"
              data-testid={`${idPrefix}-status`}
            >
              <StatusIcon />
              {message}
            </div>
            {!localizedDescription &&
              !localizedInfoMessage &&
              linkExternalProps && <ExtraInfoLink />}
          </div>
          {localizedDescription && (
            <p className="text-sm w-full mt-1">
              {localizedDescription}{' '}
              {!localizedInfoMessage && linkExternalProps && <ExtraInfoLink />}
            </p>
          )}
        </div>
        {ctaMessage && (
          <button
            className="cta-base-common cta-neutral cta-base-p shrink-0 mt-0 w-full @mobileLandscape/unitRow:w-auto @mobileLandscape/unitRow:text-xs @mobileLandscape/unitRow:py-1 @mobileLandscape/unitRow:px-5 @mobileLandscape/unitRow:mt-0"
            onClick={onCtaClick}
            data-glean-id={ctaGleanId}
            data-testid={ctaTestId}
          >
            {ctaMessage}
          </button>
        )}
        {onDeleteClick && localizedDeleteIconTitle && (
          <>
            <div className="@mobileLandscape/unitRow:hidden w-full shrink-0">
              <FtlMsg id={deleteButtonFtlId}>
                <button
                  className="cta-base-common cta-neutral cta-base-p -mt-2 w-full"
                  onClick={onDeleteClick}
                  title={localizedDeleteIconTitle}
                  aria-describedby={deleteButtonDescribedBy}
                  data-glean-id={deleteGleanId}
                >
                  Remove
                </button>
              </FtlMsg>
            </div>
            <div className="hidden @mobileLandscape/unitRow:flex">
              <ButtonIconTrash
                onClick={onDeleteClick}
                title={localizedDeleteIconTitle}
                ariaLabel={localizedDeleteIconLabel}
                {...(deleteGleanId && {
                  gleanDataAttrs: { id: deleteGleanId },
                })}
              />
            </div>
          </>
        )}
      </div>
      {localizedInfoMessage && (
        <div className="flex w-full max-w-full mt-2 gap-2 bg-gradient-to-tr from-blue-600/10 to-purple-500/10 nova:bg-none nova:bg-information rounded-md py-2 px-4 items-center">
          <LightbulbIcon className="shrink-0" ariaHidden />
          <p className="text-sm">
            {localizedInfoMessage}
            {linkExternalProps && <ExtraInfoLink />}
          </p>
        </div>
      )}
    </div>
  );
};

const RECOVERY_ICON_CLASSES =
  'ms-1.5 me-2.5 my-0.5 h-5 w-5 nova:m-0 nova:h-4 nova:w-4';

export const BackupCodesSubRow = ({
  numCodesAvailable,
  onCtaClick,
}: Pick<SubRowProps, 'onCtaClick'> & {
  numCodesAvailable?: number;
}) => {
  const ftlMsgResolver = useFtlMsgResolver();
  const hasCodesRemaining = !!numCodesAvailable && numCodesAvailable > 0;
  const icon = hasCodesRemaining ? (
    <BackupCodesIcon className={RECOVERY_ICON_CLASSES} />
  ) : (
    <BackupCodesDisabledIcon className={RECOVERY_ICON_CLASSES} />
  );
  const message = hasCodesRemaining ? (
    <FtlMsg id="tfa-row-backup-codes-available-v2" vars={{ numCodesAvailable }}>
      <p>{`${numCodesAvailable} code${
        numCodesAvailable === 1 ? '' : 's'
      } remaining`}</p>
    </FtlMsg>
  ) : (
    <FtlMsg id="tfa-row-backup-codes-not-available">
      <p>No codes available</p>
    </FtlMsg>
  );
  const ctaMessage = hasCodesRemaining
    ? ftlMsgResolver.getMsg(
        'tfa-row-backup-codes-get-new-cta-v2',
        'Create new codes'
      )
    : ftlMsgResolver.getMsg('tfa-row-backup-codes-add-cta', 'Add');

  const ctaGleanId = hasCodesRemaining
    ? 'account_pref_two_step_auth_codes_get_new_submit'
    : 'account_pref_two_step_auth_codes_add_submit';

  const ctaTestId = hasCodesRemaining
    ? 'backup-codes-get-new-button'
    : 'backup-codes-add-button';

  return (
    <SubRow
      {...{
        ctaGleanId,
        ctaMessage,
        ctaTestId,
        icon,
        message,
        onCtaClick,
      }}
      idPrefix="backup-authentication-codes"
      localizedRowTitle={ftlMsgResolver.getMsg(
        'tfa-row-backup-codes-title',
        'Backup authentication codes'
      )}
      statusIcon={hasCodesRemaining ? 'checkmark' : 'alert'}
      border={hasCodesRemaining}
      localizedDescription={ftlMsgResolver.getMsg(
        'tfa-row-backup-codes-description-2',
        'This is the safest recovery method if you canʼt use your mobile device or authenticator app.'
      )}
    />
  );
};

export const BackupPhoneSubRow = ({
  phoneNumber,
  onCtaClick,
  onDeleteClick,
}: BackupPhoneSubRowProps) => {
  const ftlMsgResolver = useFtlMsgResolver();
  const hasPhoneNumber = !!phoneNumber;
  const icon = hasPhoneNumber ? (
    <BackupRecoverySmsIcon className={RECOVERY_ICON_CLASSES} />
  ) : (
    <BackupRecoverySmsDisabledIcon className={RECOVERY_ICON_CLASSES} />
  );
  const message = hasPhoneNumber ? (
    // Phone numbers should always be displayed left-to-right, *including* in rtl languages
    <p dir="ltr">{phoneNumber}</p>
  ) : (
    <FtlMsg id="tfa-row-backup-phone-not-available-v2">
      <p>No phone number added</p>
    </FtlMsg>
  );
  const ctaMessage = hasPhoneNumber
    ? ftlMsgResolver.getMsg('tfa-row-backup-phone-change-cta', 'Change')
    : ftlMsgResolver.getMsg('tfa-row-backup-phone-add-cta', 'Add');

  const ctaGleanId = hasPhoneNumber
    ? 'account_pref_two_step_auth_phone_change_submit'
    : 'account_pref_two_step_auth_phone_add_submit';

  const ctaTestId = hasPhoneNumber
    ? 'recovery-phone-change-button'
    : 'recovery-phone-add-button';

  // Do not display 'delete' button if user does not have a phone number
  const localizedDeleteIconTitle = hasPhoneNumber
    ? ftlMsgResolver.getMsg(
        'tfa-row-backup-phone-delete-title-v2',
        'Remove recovery phone'
      )
    : undefined;

  const linkExternalProps = !hasPhoneNumber
    ? {
        href: 'https://support.mozilla.org/kb/secure-mozilla-account-two-step-authentication',
        children: ftlMsgResolver.getMsg(
          'tfa-row-backup-phone-sim-swap-risk-link',
          'Learn about SIM swap risk'
        ),
        gleanDataAttrs: {
          id: 'account_pref_two_step_auth_phone_learn_more_link',
        },
      }
    : undefined;

  return (
    <SubRow
      idPrefix="backup-recovery-phone"
      statusIcon={hasPhoneNumber ? 'checkmark' : 'alert'}
      border={hasPhoneNumber}
      {...(hasPhoneNumber && !onDeleteClick
        ? {
            // info message should only be shown when a phone number is set and the user can't delete it
            // (i.e. when the user has no other recovery method)
            localizedInfoMessage: ftlMsgResolver.getMsg(
              'tfa-row-backup-phone-delete-restriction-v2',
              'If you want to remove your recovery phone, add backup authentication codes or disable two-step authentication first to avoid getting locked out of your account.'
            ),
          }
        : null)}
      localizedDescription={ftlMsgResolver.getMsg(
        'tfa-row-backup-phone-description-v2',
        'This is the easiest recovery method if you canʼt use your authenticator app.'
      )}
      {...{
        ctaGleanId,
        ctaMessage,
        ctaTestId,
        icon,
        message,
        onCtaClick,
        onDeleteClick,
        localizedDeleteIconTitle,
        linkExternalProps,
      }}
      localizedRowTitle={ftlMsgResolver.getMsg(
        'tfa-row-backup-phone-title-v2',
        'Recovery phone'
      )}
      deleteGleanId="account_pref_two_step_auth_phone_remove_submit"
    />
  );
};

export type PasskeySubRowProps = {
  passkey: Passkey;
};

const formatDateText = (timestamp: number): string => {
  return Intl.DateTimeFormat('default', {
    year: 'numeric',
    month: 'numeric',
    day: 'numeric',
  }).format(new Date(timestamp));
};

export const PASSKEY_NAME_MAX_LENGTH = 255;

export type PasskeyNameError = 'empty' | 'too-long' | 'invalid' | 'duplicate';

/**
 * Validates a proposed passkey name (non-empty after trimming, max 255 chars,
 * display-safe unicode including emoji), mirroring the
 * authoritative auth-server rules.
 *
 * The duplicate check (case-insensitive, against `existingNames` — the other
 * passkeys on the account) is a UX-only guard; the backend does not enforce
 * name uniqueness on rename, so this only prevents obvious dupes in the UI.
 *
 * Returns an error code, or undefined if valid.
 */
export const validatePasskeyName = (
  name: string,
  existingNames: string[] = []
): PasskeyNameError | undefined => {
  const trimmed = name.trim();
  if (trimmed.length === 0) {
    return 'empty';
  }
  if (trimmed.length > PASSKEY_NAME_MAX_LENGTH) {
    return 'too-long';
  }
  if (!DISPLAY_SAFE_UNICODE_WITH_NON_BMP.test(trimmed)) {
    return 'invalid';
  }
  const normalized = trimmed.toLocaleLowerCase();
  if (
    existingNames.some(
      (other) => other.trim().toLocaleLowerCase() === normalized
    )
  ) {
    return 'duplicate';
  }
  return undefined;
};

type PasskeyDeleteModalProps = {
  passkey: Passkey;
  onDismiss: () => void;
};

const PasskeyDeleteModal = ({
  passkey,
  onDismiss,
}: PasskeyDeleteModalProps) => {
  const account = useAccount();
  const ftlMsgResolver = useFtlMsgResolver();
  const alertBar = useAlertBar();
  const handleMfaError = useMfaErrorHandler();
  const [isDeleting, setIsDeleting] = useState<boolean>(false);

  useGleanView(() => GleanMetrics.accountPref.passkeyDeleteView());

  const handleConfirmDelete = useCallback(async () => {
    setIsDeleting(true);
    // MfaGuard validates the JWT at mount, but it can expire while the user
    // lingers on the confirmation modal. Skip dismiss so MfaGuard re-prompts.
    let shouldDismiss = true;
    try {
      await account.deletePasskey(passkey.credentialId);
      GleanMetrics.accountPref.passkeyDeleteSuccessView();
      // a hack to avoid alert bar being immediately removed
      setTimeout(() => {
        alertBar.success(
          ftlMsgResolver.getMsg('passkey-delete-success', 'Passkey deleted')
        );
      }, 0);
    } catch (error) {
      if (handleMfaError(error)) {
        shouldDismiss = false;
        return;
      }
      const gleanReason = isAuthUiError(error) ? 'auth_error' : 'server_error';
      GleanMetrics.accountPref.passkeyDeleteSubmitFrontendError({
        event: { reason: gleanReason },
      });
      const localizedError = isAuthUiError(error)
        ? getLocalizedErrorMessage(ftlMsgResolver, error)
        : ftlMsgResolver.getMsg(
            'passkey-delete-error',
            'There was a problem deleting your passkey. Try again in a few minutes.'
          );
      setTimeout(() => alertBar.error(localizedError), 0);
    } finally {
      setIsDeleting(false);
      if (shouldDismiss) onDismiss();
    }
  }, [
    account,
    passkey.credentialId,
    alertBar,
    ftlMsgResolver,
    handleMfaError,
    onDismiss,
  ]);

  return (
    <Modal
      onDismiss={onDismiss}
      hasButtons={false}
      headerId="passkey-delete-header"
      descId="passkey-delete-desc"
    >
      <FtlMsg id="passkey-delete-modal-heading">
        <h2
          id="passkey-delete-header"
          className="font-heading text-xl mb-2 -mt-2 mx-4"
        >
          Delete your passkey?
        </h2>
      </FtlMsg>
      <FtlMsg id="passkey-delete-modal-content-v3">
        <p id="passkey-delete-desc" className="mb-10 mx-4">
          This passkey will be removed from your account. You’ll need to sign in
          using a password, another passkey, or linked account.
        </p>
      </FtlMsg>
      <div className="flex flex-wrap justify-center mx-2 mt-6">
        <FtlMsg id="passkey-delete-modal-cancel-button">
          <button
            className="cta-neutral mx-2 flex-1 cta-xl"
            onClick={onDismiss}
            data-glean-id="account_pref_passkey_delete_cancel"
          >
            Cancel
          </button>
        </FtlMsg>
        <FtlMsg id="passkey-delete-modal-confirm-button">
          <button
            className="cta-caution mx-2 flex-1 cta-xl"
            onClick={handleConfirmDelete}
            disabled={isDeleting}
            data-testid="confirm-delete-passkey-button"
            data-glean-id="account_pref_passkey_delete_submit_confirm"
          >
            Delete passkey
          </button>
        </FtlMsg>
      </div>
    </Modal>
  );
};

type PasskeyRenameModalProps = {
  passkey: Passkey;
  onDismiss: () => void;
};

type PasskeyNameFormData = { name: string };

const PasskeyRenameModal = ({
  passkey,
  onDismiss,
}: PasskeyRenameModalProps) => {
  const account = useAccount();
  const ftlMsgResolver = useFtlMsgResolver();
  const alertBar = useAlertBar();
  const [isSaving, setIsSaving] = useState<boolean>(false);
  // Submit/server errors surface inside the modal — the alert bar would render
  // behind the open modal.
  const [submitError, setSubmitError] = useState<string | null>(null);
  // Validate only on submit (never while typing), so the error appears only
  // when the user clicks Save.
  const { register, handleSubmit, formState, clearErrors } =
    useForm<PasskeyNameFormData>({
      mode: 'onSubmit',
      reValidateMode: 'onSubmit',
      defaultValues: { name: passkey.name },
    });

  useGleanView(() => GleanMetrics.accountPref.passkeyRenameView());

  // Names of the account's other passkeys, used to block obvious duplicates.
  const otherPasskeyNames = (account.passkeys ?? [])
    .filter((p) => p.credentialId !== passkey.credentialId)
    .map((p) => p.name);

  const localizeValidationError = (name: string): string | true => {
    switch (validatePasskeyName(name, otherPasskeyNames)) {
      case 'empty':
        return ftlMsgResolver.getMsg(
          'passkey-rename-error-empty',
          'Enter a name for this passkey'
        );
      case 'too-long':
        return ftlMsgResolver.getMsg(
          'passkey-rename-error-too-long',
          'The name must contain fewer than 256 characters.'
        );
      case 'invalid':
        return ftlMsgResolver.getMsg(
          'passkey-rename-error-invalid',
          'Only letters, numbers, punctuation marks and symbols are allowed.'
        );
      case 'duplicate':
        return ftlMsgResolver.getMsg(
          'passkey-rename-error-duplicate',
          'A passkey with this name already exists'
        );
      default:
        return true;
    }
  };

  const onSubmit = useCallback(
    async ({ name }: PasskeyNameFormData) => {
      setIsSaving(true);
      setSubmitError(null);
      try {
        await account.renamePasskey(passkey.credentialId, name.trim());
        GleanMetrics.accountPref.passkeyRenameSuccessView();
        // a hack to avoid alert bar being immediately removed
        setTimeout(() => {
          alertBar.success(
            ftlMsgResolver.getMsg('passkey-rename-success', 'Passkey renamed')
          );
        }, 0);
        onDismiss();
      } catch (error) {
        const gleanReason = isAuthUiError(error)
          ? 'auth_error'
          : 'server_error';
        GleanMetrics.accountPref.passkeyRenameSubmitFrontendError({
          event: { reason: gleanReason },
        });
        const localizedError = isAuthUiError(error)
          ? getLocalizedErrorMessage(ftlMsgResolver, error)
          : ftlMsgResolver.getMsg(
              'passkey-rename-error',
              'There was a problem renaming your passkey. Try again in a few minutes.'
            );
        setSubmitError(localizedError);
      } finally {
        setIsSaving(false);
      }
    },
    [account, passkey.credentialId, alertBar, ftlMsgResolver, onDismiss]
  );

  return (
    <Modal
      onDismiss={onDismiss}
      hasButtons={false}
      headerId="passkey-rename-header"
      descId="passkey-rename-desc"
    >
      <form onSubmit={handleSubmit(onSubmit)}>
        <FtlMsg id="passkey-rename-modal-heading">
          <h2
            id="passkey-rename-header"
            className="font-heading text-xl mb-4 -mt-2 mx-4"
          >
            Rename passkey
          </h2>
        </FtlMsg>
        <FtlMsg id="passkey-rename-modal-description">
          <p id="passkey-rename-desc" className="sr-only">
            Enter a new name for this passkey.
          </p>
        </FtlMsg>
        {submitError && (
          <Banner
            type="error"
            content={{ localizedDescription: submitError }}
            className="mx-4"
          />
        )}
        {formState.errors.name?.message && (
          <Banner
            type="error"
            bannerId="passkey-rename-name-error"
            content={{ localizedDescription: formState.errors.name.message }}
            className="mx-4"
          />
        )}
        <div className="mx-4">
          <InputText
            name="name"
            label={ftlMsgResolver.getMsg(
              'passkey-rename-input-label',
              'Passkey name'
            )}
            defaultValue={passkey.name}
            autoFocus
            prefixDataTestId="passkey-rename"
            hasErrors={!!formState.errors.name}
            errorText={formState.errors.name?.message}
            ariaDescribedBy={
              formState.errors.name?.message
                ? 'passkey-rename-name-error'
                : undefined
            }
            onChange={() => {
              // Clear validation + submit errors as soon as the user edits.
              if (formState.errors.name) {
                clearErrors('name');
              }
              setSubmitError(null);
            }}
            registration={register('name', {
              validate: localizeValidationError,
            })}
          />
        </div>
        <div className="flex justify-center mx-2 mt-6">
          <FtlMsg id="passkey-rename-cancel-button">
            <button
              type="button"
              className="cta-neutral mx-2 flex-1 cta-xl"
              onClick={onDismiss}
              disabled={isSaving}
              data-testid="passkey-rename-cancel-button"
            >
              Cancel
            </button>
          </FtlMsg>
          <FtlMsg id="passkey-rename-save-button">
            <button
              type="submit"
              className="cta-primary mx-2 flex-1 cta-xl"
              disabled={isSaving || !!formState.errors.name}
              data-testid="passkey-rename-save-button"
              data-glean-id="account_pref_passkey_rename_submit"
            >
              Save
            </button>
          </FtlMsg>
        </div>
      </form>
    </Modal>
  );
};

export const PasskeySubRow = ({ passkey }: PasskeySubRowProps) => {
  const ftlMsgResolver = useFtlMsgResolver();
  const nameId = useId();
  const [renameModalRevealed, revealRenameModal, hideRenameModal] =
    useBooleanState();
  const [deleteModalRevealed, revealDeleteModal, hideDeleteModal] =
    useBooleanState();
  const renameButtonRef = useRef<HTMLButtonElement>(null);
  // Remove (narrow) or the trash icon (wide), whichever opened the dialog.
  const deleteTriggerRef = useRef<HTMLButtonElement | null>(null);
  useFocusOnTriggeringElementOnClose(renameModalRevealed, renameButtonRef);
  useFocusOnTriggeringElementOnClose(deleteModalRevealed, deleteTriggerRef);

  const createdDateFluent = getLocalizedDate(
    passkey.createdAt,
    LocalizedDateOptions.NumericDate
  );

  const createdDateText = formatDateText(passkey.createdAt);

  const lastUsedDateFluent = passkey.lastUsedAt
    ? getLocalizedDate(passkey.lastUsedAt, LocalizedDateOptions.NumericDate)
    : undefined;

  const lastUsedText =
    passkey.lastUsedAt != null ? formatDateText(passkey.lastUsedAt) : undefined;

  const localizedDescription = (
    <span className="flex flex-col gap-1 mobileLandscape:flex-row mobileLandscape:gap-12">
      <FtlMsg
        id="passkey-sub-row-created-date"
        vars={{ createdDate: createdDateFluent }}
      >
        <span>Created: {createdDateText}</span>
      </FtlMsg>
      {lastUsedText && lastUsedDateFluent && (
        <FtlMsg
          id="passkey-sub-row-last-used-date"
          vars={{ lastUsedDate: lastUsedDateFluent }}
        >
          <span>Last used: {lastUsedText}</span>
        </FtlMsg>
      )}
    </span>
  );

  return (
    <>
      <SubRow
        idPrefix="passkey"
        icon={
          <PasskeyIcon
            ariaHidden
            className="h-8 w-5 text-purple-600 nova:text-accent-primary"
          />
        }
        localizedRowTitle={passkey.name}
        rowTitleContent={
          <span className="flex items-center gap-2">
            <span id={nameId} className="font-semibold">
              {passkey.name}
            </span>
            {/* p-1 with -m-1 gives a 24px target (WCAG 2.5.8) without moving the icon. */}
            <button
              type="button"
              className="group p-1 -m-1 rounded focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus"
              onClick={revealRenameModal}
              ref={renameButtonRef}
              aria-label={ftlMsgResolver.getMsg(
                'passkey-sub-row-rename-label',
                `Rename ${passkey.name}`,
                { nickname: passkey.name }
              )}
              title={ftlMsgResolver.getMsg(
                'passkey-sub-row-rename-title',
                'Rename passkey'
              )}
              data-testid="passkey-rename-button"
            >
              <EditIcon
                ariaHidden
                className="w-4 h-4 shrink-0 text-grey-500 group-hover:text-grey-900 nova:text-deemphasized nova:group-hover:text-default nova:transition-colors"
              />
            </button>
          </span>
        }
        localizedDescription={localizedDescription}
        // TODO (passkeys phase 2): show upgrade prompt when passkey.prfEnabled
        onDeleteClick={(event) => {
          event.stopPropagation();
          // stopPropagation keeps this click from reaching Glean's document-level
          // auto-element-click listener, so record it explicitly.
          GleanMetrics.handleClickEvent(event.nativeEvent);
          deleteTriggerRef.current = event.currentTarget;
          revealDeleteModal();
        }}
        localizedDeleteIconTitle={ftlMsgResolver.getMsg(
          'passkey-sub-row-delete-title',
          'Delete passkey'
        )}
        localizedDeleteIconLabel={ftlMsgResolver.getMsg(
          'passkey-sub-row-delete-label',
          `Delete ${passkey.name}`,
          { nickname: passkey.name }
        )}
        deleteButtonFtlId="passkey-sub-row-remove-button"
        deleteButtonDescribedBy={nameId}
        deleteGleanId="account_pref_passkey_delete_submit"
      />
      {renameModalRevealed && (
        <PasskeyRenameModal passkey={passkey} onDismiss={hideRenameModal} />
      )}
      {deleteModalRevealed && (
        <MfaGuard
          requiredScope="passkey"
          onDismissCallback={async () => {
            hideDeleteModal();
          }}
          reason={MfaReason.removePasskey}
        >
          <PasskeyDeleteModal passkey={passkey} onDismiss={hideDeleteModal} />
        </MfaGuard>
      )}
    </>
  );
};

export default SubRow;
