/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import React, { useId, useRef } from 'react';
import Avatar from '../Avatar';
import { Account } from '../../../models/Account';
import classNames from 'classnames';
import { useFocusOnTriggeringElementOnClose } from '../../../lib/hooks';
import { Link, useLocation } from 'react-router';
import { useLocalization } from '@fluent/react';
import { AlertFullIcon, CheckmarkGreenIcon } from '../../Icons';
import { GleanClickEventDataAttrs } from '../../../lib/types';
import GleanMetrics from '../../../lib/glean';

type ModalButtonProps = {
  ctaText: string;
  className?: string;
  revealModal: () => void;
  modalRevealed?: boolean;
  alertBarRevealed?: boolean;
  prefixDataTestId?: string;
  gleanDataAttrs?: GleanClickEventDataAttrs;
  labelProps?: Pick<
    React.HTMLAttributes<HTMLButtonElement>,
    'id' | 'aria-label' | 'aria-labelledby'
  >;
};

export const ModalButton = ({
  ctaText,
  className,
  revealModal,
  modalRevealed,
  alertBarRevealed,
  prefixDataTestId = '',
  gleanDataAttrs,
  labelProps,
}: ModalButtonProps) => {
  const modalTriggerElement = useRef<HTMLButtonElement>(null);
  // If the UnitRow children contains an AlertBar that is revealed,
  // don't redirect focus back to the element that opened the modal
  // because focus will be set in the AlertBar.
  useFocusOnTriggeringElementOnClose(
    modalRevealed,
    modalTriggerElement,
    alertBarRevealed
  );

  function formatDataTestId(id: string) {
    return prefixDataTestId ? `${prefixDataTestId}-${id}` : id;
  }

  return (
    <button
      className={classNames(
        'cta-base-common transition-standard',
        className || 'cta-neutral cta-base-p',
        'w-full @mobileLandscape/unitRow:w-max @mobileLandscape/unitRow:max-w-64 @mobileLandscape/unitRow:text-xs @mobileLandscape/unitRow:py-1 @mobileLandscape/unitRow:px-5 @mobileLandscape/unitRow:mt-0'
      )}
      data-testid={formatDataTestId('unit-row-modal-button')}
      {...labelProps}
      ref={modalTriggerElement}
      onClick={(e) => {
        // Prevent the click that opens the modal from immediately
        // bubbling to the overlay “outside click” handler and closing it.
        e.stopPropagation();
        // stopPropagation also keeps this click from reaching Glean's
        // document-level auto-element-click listener, so record it explicitly.
        if (gleanDataAttrs) {
          GleanMetrics.handleClickEvent(e.nativeEvent);
        }
        revealModal();
      }}
      {...(gleanDataAttrs && {
        'data-glean-id': gleanDataAttrs.id,
        'data-glean-type': gleanDataAttrs.type,
        'data-glean-label': gleanDataAttrs.label,
      })}
    >
      {ctaText}
    </button>
  );
};

export type UnitRowProps = {
  avatar?: Account['avatar'];
  header: string;
  headerId?: string;
  headerValue?: string | boolean;
  hideHeaderValue?: boolean;
  defaultHeaderValueText?: string;
  ctaText?: string;
  ctaAriaLabel?: string;
  ctaGleanDataAttrs?: GleanClickEventDataAttrs;
  secondaryCtaText?: string;
  secondaryCtaRoute?: string;
  secondaryButtonClassName?: string;
  secondaryButtonTestId?: string;
  secondaryButtonGleanDataAttrs?: GleanClickEventDataAttrs;
  secondaryModalGleanDataAttrs?: GleanClickEventDataAttrs;
  children?: React.ReactNode;
  headerContent?: React.ReactNode;
  actionContent?: React.ReactNode;
  headerValueClassName?: string;
  route?: string;
  revealModal?: () => void;
  revealSecondaryModal?: () => void;
  alertBarRevealed?: boolean;
  hideCtaText?: boolean;
  prefixDataTestId?: string;
  disabled?: boolean;
  disabledReason?: string;
  disabledDescribedBy?: string;
  ctaOnClickAction?: () => void;
  statusIcon?: 'checkmark' | 'alert';
  subRows?: React.ReactNode;
};

export const UnitRow = ({
  avatar,
  header,
  headerId,
  headerValue,
  hideHeaderValue = false,
  route,
  children,
  headerContent,
  actionContent,
  headerValueClassName,
  defaultHeaderValueText,
  ctaText,
  ctaAriaLabel,
  ctaGleanDataAttrs,
  secondaryCtaText,
  secondaryCtaRoute,
  secondaryButtonClassName,
  secondaryButtonTestId = 'secondary-button',
  secondaryButtonGleanDataAttrs,
  secondaryModalGleanDataAttrs,
  revealModal,
  revealSecondaryModal,
  alertBarRevealed,
  hideCtaText,
  prefixDataTestId = '',
  disabled = false,
  disabledReason = '',
  disabledDescribedBy,
  ctaOnClickAction,
  statusIcon,
  subRows,
}: UnitRowProps) => {
  const { l10n } = useLocalization();
  const localizedCtaAdd = l10n.getString(
    'row-defaults-action-add',
    null,
    'Add'
  );
  const localizedCtaChange = l10n.getString(
    'row-defaults-action-change',
    null,
    'Change'
  );

  defaultHeaderValueText =
    defaultHeaderValueText ||
    l10n.getString('row-defaults-status', null, 'None');
  secondaryCtaText =
    secondaryCtaText ||
    l10n.getString('row-defaults-action-disable', null, 'Disable');
  ctaText = ctaText || (headerValue ? localizedCtaChange : localizedCtaAdd);

  const location = useLocation();
  const hasSecondaryCta =
    !disabled && !!(secondaryCtaRoute || revealSecondaryModal);
  const generatedId = useId();
  const headingId = headerId || `${generatedId}-heading`;
  // Names each CTA "<CTA text> <row heading>", e.g. "Change Password".
  const labelByHeading = (ctaId: string) => ({
    id: ctaId,
    'aria-labelledby': `${ctaId} ${headingId}`,
  });
  const primaryCtaLabel = ctaAriaLabel
    ? { 'aria-label': ctaAriaLabel }
    : labelByHeading(`${generatedId}-cta`);
  const secondaryCtaLabel = labelByHeading(`${generatedId}-secondary-cta`);

  function formatDataTestId(id: string) {
    return prefixDataTestId ? `${prefixDataTestId}-${id}` : id;
  }

  return (
    <div className="unit-row @container/row">
      <div className="font-header w-full mb-1 mobileLandscape:flex-none mobileLandscape:mb-0 mobileLandscape:me-2 mobileLandscape:w-40">
        <span className="flex justify-between items-center">
          <h3
            data-testid={formatDataTestId('unit-row-header')}
            id={headingId}
            className="scroll-mt-32 break-word"
          >
            {header}
          </h3>
          {headerContent && <span>{headerContent}</span>}
        </span>
      </div>
      <div className="flex flex-col w-full @container/unitRow">
        <div className="w-full @mobileLandscape/unitRow:flex">
          <div className="unit-row-content pe-4">
            {avatar ? (
              <Avatar
                className="mx-auto @mobileLandscape/unitRow:mx-0 w-32 @mobileLandscape/unitRow:w-16 text-center"
                {...{ avatar }}
              />
            ) : (
              !hideHeaderValue && (
                <div className="flex gap-2">
                  {statusIcon && statusIcon === 'checkmark' && (
                    <CheckmarkGreenIcon
                      className="scale-125 nova:scale-100 nova:self-center"
                      mode="enabled"
                      ariaHidden
                    />
                  )}
                  {statusIcon && statusIcon === 'alert' && (
                    <AlertFullIcon
                      className="scale-125 nova:scale-100 nova:self-center"
                      mode="attention"
                      ariaHidden
                    />
                  )}
                  <p
                    className={classNames('font-bold', headerValueClassName)}
                    data-testid={formatDataTestId('unit-row-header-value')}
                  >
                    {headerValue || defaultHeaderValueText}
                  </p>
                </div>
              )
            )}
            {children}
          </div>

          {(actionContent ||
            route ||
            revealModal ||
            secondaryCtaRoute ||
            revealSecondaryModal ||
            disabled) && (
            <div className="unit-row-actions @mobileLandscape/unitRow:flex-1 @mobileLandscape/unitRow:flex @mobileLandscape/unitRow:justify-end ">
              <div
                className={classNames(
                  'flex items-center nova:h-auto nova:min-h-8 gap-2 mt-4 @mobileLandscape/unitRow:mt-0',
                  // Below mobileLandscape both CTAs are full width, so stack them.
                  hasSecondaryCta
                    ? 'flex-wrap @mobileLandscape/unitRow:flex-nowrap @mobileLandscape/unitRow:h-8'
                    : 'h-8'
                )}
              >
                {/* Primary Action */}
                {!hideCtaText &&
                  ctaText &&
                  (disabled ? (
                    <button
                      className="cta-neutral cta-base-common cta-base-p transition-standard me-1 w-full @mobileLandscape/unitRow:w-max @mobileLandscape/unitRow:max-w-64 @mobileLandscape/unitRow:text-xs @mobileLandscape/unitRow:py-1 @mobileLandscape/unitRow:px-5 @mobileLandscape/unitRow:mt-0 nova:py-2 nova:@mobileLandscape/unitRow:py-1"
                      data-testid={formatDataTestId('unit-row-disabled')}
                      {...primaryCtaLabel}
                      aria-describedby={disabledDescribedBy}
                      title={disabledReason}
                      aria-disabled="true"
                    >
                      {ctaText}
                    </button>
                  ) : (
                    <>
                      {/* Priority 1: Route link */}
                      {route && (
                        <Link
                          className="cta-neutral cta-base-common cta-base-p transition-standard me-1 w-full @mobileLandscape/unitRow:w-max @mobileLandscape/unitRow:max-w-64 @mobileLandscape/unitRow:text-xs @mobileLandscape/unitRow:py-1 @mobileLandscape/unitRow:px-5 @mobileLandscape/unitRow:mt-0 nova:py-2 nova:@mobileLandscape/unitRow:py-1"
                          data-testid={formatDataTestId('unit-row-route')}
                          to={`${route}${location.search}`}
                          {...primaryCtaLabel}
                          onClick={ctaOnClickAction}
                          {...(ctaGleanDataAttrs && {
                            'data-glean-id': ctaGleanDataAttrs.id,
                            'data-glean-type': ctaGleanDataAttrs.type,
                            'data-glean-label': ctaGleanDataAttrs.label,
                          })}
                        >
                          {ctaText}
                        </Link>
                      )}

                      {/* Priority 2: Modal button (only if no route) */}
                      {!route && revealModal && (
                        <ModalButton
                          {...{
                            revealModal,
                            ctaText,
                            alertBarRevealed,
                            prefixDataTestId,
                          }}
                          gleanDataAttrs={ctaGleanDataAttrs}
                          labelProps={primaryCtaLabel}
                        />
                      )}
                    </>
                  ))}

                {/* Secondary Actions (only when not disabled) */}
                {!disabled && (
                  <>
                    {secondaryCtaRoute && (
                      <Link
                        className="cta-neutral cta-base cta-base-p transition-standard me-1"
                        data-testid={formatDataTestId(
                          'unit-row-secondary-route'
                        )}
                        to={`${secondaryCtaRoute}${location.search}`}
                        {...secondaryCtaLabel}
                        {...(secondaryButtonGleanDataAttrs && {
                          'data-glean-id': secondaryButtonGleanDataAttrs.id,
                          'data-glean-type': secondaryButtonGleanDataAttrs.type,
                          'data-glean-label':
                            secondaryButtonGleanDataAttrs.label,
                        })}
                      >
                        {secondaryCtaText}
                      </Link>
                    )}

                    {revealSecondaryModal && (
                      <ModalButton
                        revealModal={revealSecondaryModal}
                        ctaText={secondaryCtaText}
                        className={secondaryButtonClassName}
                        alertBarRevealed={alertBarRevealed}
                        prefixDataTestId={secondaryButtonTestId}
                        gleanDataAttrs={secondaryButtonGleanDataAttrs}
                        labelProps={secondaryCtaLabel}
                      />
                    )}
                  </>
                )}

                {/* Custom action content (always rendered) */}
                {actionContent}
              </div>
            </div>
          )}
        </div>
        {subRows ? subRows : ''}
      </div>
    </div>
  );
};

export default UnitRow;
