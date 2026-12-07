/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import React, {
  memo,
  useCallback,
  useDeferredValue,
  useEffect,
  useId,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import { FtlMsg } from 'fxa-react/lib/utils';
import LoadingSpinner from 'fxa-react/components/LoadingSpinner';
import { canDeleteCollection } from '../../../lib/sync-data';
import { useFtlMsgResolver } from '../../../models';
import Banner from '../../Banner';
import { ReactComponent as CheckIcon } from '../../Icons/nova/checkmark-circle-fill.min.svg';
import { ReactComponent as DeleteIcon } from '../../Icons/nova/delete.min.svg';
import { ReactComponent as WarningIcon } from '../../Icons/nova/warning-fill.min.svg';
import { ClosedEye, OpenEye } from '../../InputPassword';
import CollectionIcon from '../PageSyncData/CollectionIcon';
import { formatCount, formatDate, formatSize } from '../PageSyncData/format';
import SyncDataCard, {
  SYNC_DATA_FOCUS_FALLBACK_ID,
} from '../PageSyncData/SyncDataCard';
import SyncDataSkeleton, {
  syncDataListClassName,
  syncDataRowClassName,
} from '../PageSyncData/SyncDataSkeleton';
import {
  LOAD_ALL_MAX_ITEMS,
  SyncDataCollectionSummary,
  SyncDataItem,
} from '../PageSyncData/types';
import {
  useCollectionName,
  useItemCount,
} from '../PageSyncData/useCollectionName';

export type SyncDataCollectionProps = {
  collection: SyncDataCollectionSummary;
  /** The items loaded so far, newest first. An item that does not change keeps its object, so its row does not render again. */
  items: SyncDataItem[];
  status: 'loading' | 'ready' | 'error';
  hasMore: boolean;
  isLoadingMore?: boolean;
  /** The number of loaded records that the page cannot read. */
  unreadable?: number;
  onBack: () => void;
  onRetry: () => void;
  onLoadMore: () => void;
  /** Asks to delete items. The caller confirms, then removes them from `items`. */
  onDeleteItems: (ids: string[]) => void;
  /** Asks to delete the collection from the server. The caller confirms. */
  onDeleteCollection: () => void;
  /** Gives the password or the card number of one item. The value stays in this component only while it shows. */
  onReveal: (id: string) => Promise<string | undefined>;
  /** The result of the last delete or load. It shows in the selection bar. */
  localizedNotice?: string;
  isNoticeError?: boolean;
  /** The notice is old: the user changed the selection or the filter, or a result without an error showed for `NOTICE_MS`. */
  onDismissNotice?: () => void;
};

const checkboxClassName =
  'w-4 h-4 shrink-0 cursor-pointer accent-blue-500 nova:accent-[var(--color-accent-primary)]';
const iconButtonClassName =
  'flex shrink-0 min-w-11 h-11 items-center justify-center rounded nova:rounded-full hover:bg-hover-tint focus-visible-default';
const MASK = '••••••••';
const FILTER_MIN_ITEMS = 6;
const SKELETON_MAX_ROWS = 8;
export const REVEAL_MS = 30_000;
export const NOTICE_MS = 6_000;
// Hostnames and URLs read left to right in every locale.
const LTR_FIELD: Record<string, 'title' | 'subtitle'> = {
  passwords: 'title',
  bookmarks: 'subtitle',
  history: 'subtitle',
};
const HIDDEN_SCHEME = 'https://';
// The height of a usual row at the narrow and the wide layout. A row that had no layout yet takes it.
const THREE_LINES = '[contain-intrinsic-size:auto_87px]';
const ROW_SIZE: Record<string, string> = {
  bookmarks: THREE_LINES,
  history: THREE_LINES,
  addresses: THREE_LINES,
  addons: THREE_LINES,
  tabs: THREE_LINES,
  passwords:
    '[contain-intrinsic-size:auto_138px] mobileLandscape:[contain-intrinsic-size:auto_98px]',
  creditcards:
    '[contain-intrinsic-size:auto_130px] mobileLandscape:[contain-intrinsic-size:auto_112px]',
};
const ROW_SIZE_DEFAULT = '[contain-intrinsic-size:auto_4.5rem]';

// One observer for all rows. It reports a row when the row first has a layout and when its size changes, so a row that is off screen is not measured.
const rowMeasures = new WeakMap<Element, () => void>();
const rowResizes =
  typeof ResizeObserver === 'undefined'
    ? undefined
    : new ResizeObserver((entries) =>
        entries.forEach((entry) => rowMeasures.get(entry.target)?.())
      );

type ItemProps = {
  item: SyncDataItem;
  collectionName: string;
  canDeleteItems: boolean;
};

type ItemTextProps = ItemProps & { titleId: string };

const ItemText = memo(
  ({ item, collectionName, canDeleteItems, titleId }: ItemTextProps) => {
    const fieldText = (field: 'title' | 'subtitle', text: string) => {
      if (LTR_FIELD[collectionName] !== field) {
        return <bdi>{text}</bdi>;
      }
      // The usual scheme only takes room in a cut line. A screen reader and the expanded text keep it.
      const scheme = text.startsWith(HIDDEN_SCHEME) ? HIDDEN_SCHEME : '';
      return (
        <span dir="ltr">
          {scheme && <span data-scheme>{scheme}</span>}
          {/* A long address breaks after a slash, not inside a word. */}
          {(text.slice(scheme.length).match(/[^/]*\/+|[^/]+$/g) ?? []).map(
            (part, i) => (
              <React.Fragment key={i}>
                {part}
                <wbr />
              </React.Fragment>
            )
          )}
        </span>
      );
    };

    // The box reads left to right, so the cut is at the end of the address. The text keeps the side of the page.
    const oneLine = LTR_FIELD[collectionName] === 'subtitle' && { dir: 'ltr' };

    return (
      <>
        {/* The box takes the direction of its text, so the cut is at the end of the title. The text keeps the side of the page. */}
        <span
          id={titleId}
          dir="auto"
          className="font-semibold text-left rtl:text-right"
        >
          {fieldText('title', item.title)}
        </span>
        {item.subtitle && collectionName !== 'passwords' && (
          <span
            className="text-sm text-deemphasized rtl:text-right"
            {...oneLine}
          >
            {fieldText('subtitle', item.subtitle)}
          </span>
        )}
        {item.detail && (
          <span className="text-xs text-deemphasized">
            <bdi>{item.detail}</bdi>
          </span>
        )}
        {!item.deletable && canDeleteItems && (
          <FtlMsg
            id={
              collectionName === 'bookmarks'
                ? 'sync-data-collection-folder-hint'
                : 'sync-data-collection-item-hint'
            }
          >
            <span className="text-xs text-deemphasized italic">
              {collectionName === 'bookmarks'
                ? 'Folders can’t be deleted here'
                : 'This item can’t be deleted here'}
            </span>
          </FtlMsg>
        )}
      </>
    );
  }
);

type ItemActionsProps = ItemProps & {
  /** The password or the card number of this item, while it shows. */
  secret?: string;
  revealFailed: boolean;
  isFocusFallback: boolean;
  onDelete: (id: string, button: HTMLElement) => void;
  onReveal: (id: string) => void;
  onHide: () => void;
};

/** The delete button and the secret of one row. The accessible names are text inside the buttons, so that no attribute holds record data. */
const ItemActions = memo(
  ({
    item,
    collectionName,
    canDeleteItems,
    secret,
    revealFailed,
    isFocusFallback,
    onDelete,
    onReveal,
    onHide,
  }: ItemActionsProps) => {
    const ftlMsgResolver = useFtlMsgResolver();
    const isRevealed = secret !== undefined;
    const isCard = collectionName === 'creditcards';
    const [showId, hideId, what] = isCard
      ? [
          'sync-data-collection-show-card',
          'sync-data-collection-hide-card',
          'card number',
        ]
      : [
          'sync-data-collection-show-password',
          'sync-data-collection-hide-password',
          'password',
        ];
    const { title } = item;
    const [user, ...domain] = (item.subtitle ?? '').split('@');
    const Eye = isRevealed ? ClosedEye : OpenEye;

    return (
      <>
        {item.deletable && (
          // Positioned, so it takes the click where the target of the row's "Show more" is over it.
          <button
            type="button"
            id={isFocusFallback ? SYNC_DATA_FOCUS_FALLBACK_ID : undefined}
            className={`${iconButtonClassName} relative gap-1.5 px-2.5 mt-1 me-1 text-sm text-red-700 dark:text-red-400 nova:text-error`}
            onClick={(e) => onDelete(item.id, e.currentTarget)}
            title={ftlMsgResolver.getMsg(
              'sync-data-collection-delete-item',
              'Delete'
            )}
          >
            <DeleteIcon className="w-5 h-5" aria-hidden />
            <FtlMsg id="sync-data-collection-delete-item">
              <span className="hidden mobileLandscape:inline" aria-hidden>
                Delete
              </span>
            </FtlMsg>
            <span className="sr-only">
              {ftlMsgResolver.getMsg(
                'sync-data-collection-delete-item-named',
                `Delete ${title}`,
                { title }
              )}
            </span>
          </button>
        )}
        {item.hasSecret && (
          <dl
            className={`grid grid-cols-1 mobileLandscape:grid-cols-[auto_minmax(0,1fr)] gap-x-3 mobileLandscape:gap-y-1 w-full -mt-2 pb-3 pe-1 text-sm ${canDeleteItems ? 'ps-11' : 'ps-4'}`}
          >
            {item.subtitle && collectionName === 'passwords' && (
              <>
                <FtlMsg id="sync-data-collection-field-username">
                  <dt className="text-xs mobileLandscape:text-sm text-deemphasized">
                    Username
                  </dt>
                </FtlMsg>
                <dd className="pe-3 mb-2 mobileLandscape:mb-0 [overflow-wrap:anywhere]">
                  <bdi>
                    {user}
                    {domain.length > 0 && (
                      // A long address breaks before the domain, not inside it.
                      <>
                        <wbr />@{domain.join('@')}
                      </>
                    )}
                  </bdi>
                </dd>
              </>
            )}
            <dt className="text-xs mobileLandscape:text-sm text-deemphasized">
              {isCard
                ? ftlMsgResolver.getMsg(
                    'sync-data-collection-field-card-number',
                    'Card number'
                  )
                : ftlMsgResolver.getMsg(
                    'sync-data-collection-field-password',
                    'Password'
                  )}
            </dt>
            <dd className="flex items-start gap-2 min-w-0">
              {/* The value takes the room, so the button stays at the end of the row when the value shows. */}
              {isRevealed ? (
                <span
                  dir="ltr"
                  className="flex-1 min-w-0 font-mono break-all select-all"
                >
                  {secret}
                </span>
              ) : revealFailed ? (
                <FtlMsg id="sync-data-collection-reveal-error">
                  <span role="alert" className="flex-1 text-error">
                    Can’t show this value
                  </span>
                </FtlMsg>
              ) : (
                <span className="flex-1 font-mono" aria-hidden>
                  {MASK}
                </span>
              )}
              <button
                type="button"
                className={`${iconButtonClassName} w-11 -my-3 text-deemphasized`}
                onClick={() => (isRevealed ? onHide() : onReveal(item.id))}
                aria-pressed={isRevealed}
                title={
                  isRevealed
                    ? ftlMsgResolver.getMsg('sync-data-collection-hide', 'Hide')
                    : ftlMsgResolver.getMsg('sync-data-collection-show', 'Show')
                }
              >
                <span className="sr-only">
                  {isRevealed
                    ? ftlMsgResolver.getMsg(
                        hideId,
                        `Hide ${what} for ${title}`,
                        { title }
                      )
                    : ftlMsgResolver.getMsg(
                        showId,
                        `Show ${what} for ${title}`,
                        { title }
                      )}
                </span>
                <Eye
                  width="20"
                  height="20"
                  className="stroke-current nova:stroke-none"
                  aria-hidden
                />
              </button>
            </dd>
          </dl>
        )}
      </>
    );
  }
);

type RowProps = ItemActionsProps & {
  /** The filter does not match the row. The row stays in the page, so a filter change mounts no rows. */
  hidden: boolean;
  checked: boolean;
  onToggle: (id: string, on: boolean) => void;
};

/**
 * One row. Its props change only with its own data, so an action on one row
 * does not render the others again. A row of a list of addresses cuts each
 * part of its text to one line, so each row has the height of the estimate.
 * Other rows cut each part to two lines. A row with cut text gets a control
 * that shows all of it.
 */
const Row = memo(({ hidden, checked, onToggle, ...actions }: RowProps) => {
  const { item, collectionName, canDeleteItems } = actions;
  const ftlMsgResolver = useFtlMsgResolver();
  const titleId = useId();
  const textRef = useRef<HTMLSpanElement>(null);
  const [isClamped, setIsClamped] = useState(false);
  const [expanded, setExpanded] = useState(false);
  // The text is the label of the checkbox of a row that the user can delete.
  const Wrapper = item.deletable ? 'label' : 'div';
  // The text starts after the column of the checkboxes.
  const indent = canDeleteItems ? 'ps-11' : 'ps-4';
  const isOneLine = LTR_FIELD[collectionName] === 'subtitle';
  // The control is over the end of the last line, so it adds no height to a row that comes into view.
  const isOverText = isOneLine && !expanded;
  // The control starts under the delete button, which is wider than the control at the wide layout.
  const controlRoom = item.deletable
    ? '[&>:last-child]:pe-7 mobileLandscape:[&>:last-child]:pe-0'
    : '[&>:last-child]:pe-20';

  useLayoutEffect(() => {
    const el = textRef.current;
    if (expanded || !el) return;
    const measure = () =>
      setIsClamped(
        Array.from(el.children).some(
          (child) =>
            child.scrollHeight > child.clientHeight ||
            child.scrollWidth > child.clientWidth
        )
      );
    // A browser without the observer, and a test, measure one time.
    if (!rowResizes) {
      measure();
      return;
    }
    rowMeasures.set(el, measure);
    rowResizes.observe(el);
    return () => rowResizes.unobserve(el);
  }, [expanded]);

  return (
    // An off-screen row skips layout and paint, and takes the height that `ROW_SIZE` gives its collection. The negative margin puts the top border of the first shown row under the border of the list.
    <li
      hidden={hidden}
      className={`${syncDataRowClassName} relative -mt-px first:mt-0 flex-wrap items-start [content-visibility:auto] ${ROW_SIZE[collectionName] ?? ROW_SIZE_DEFAULT} ${hidden ? 'hidden' : 'flex'} ${checked ? 'bg-blue-500/5 dark:bg-blue-500/20 [--selected:theme(colors.blue.500)] nova:[--selected:var(--color-accent-primary)] shadow-[inset_2px_0_0_var(--selected)] rtl:shadow-[inset_-2px_0_0_var(--selected)]' : ''}`}
    >
      <div className="flex-1 min-w-0">
        <Wrapper
          className={`flex items-start gap-3 py-3 ${item.deletable ? 'ps-4 cursor-pointer' : indent}`}
        >
          {item.deletable && (
            <input
              type="checkbox"
              className={`${checkboxClassName} mt-1`}
              checked={checked}
              onChange={(e) => onToggle(item.id, e.target.checked)}
              aria-labelledby={titleId}
            />
          )}
          <span
            ref={textRef}
            // The room for the control is fixed, so a longer translation of its text covers the end of the line.
            className={`flex-1 min-w-0 flex flex-col [overflow-wrap:anywhere] ${expanded ? '' : `[&_[data-scheme]]:sr-only ${isOneLine ? '[&>span]:block [&>span]:truncate [&_wbr]:hidden' : '[&>span]:line-clamp-2'}`} ${isOverText && isClamped ? controlRoom : ''}`}
          >
            <ItemText {...{ item, collectionName, canDeleteItems, titleId }} />
          </span>
        </Wrapper>
        {(isClamped || expanded) && (
          // Positioned, so the part of the target that is over the text takes the click.
          <button
            type="button"
            className={`min-h-11 rounded underline focus-visible-default ${isOverText ? 'absolute bottom-0 end-1 text-xs' : `relative block -mt-5 text-sm ${canDeleteItems ? 'ms-11' : 'ms-4'}`}`}
            aria-expanded={expanded}
            onClick={() => setExpanded(!expanded)}
          >
            {expanded
              ? ftlMsgResolver.getMsg(
                  'sync-data-collection-show-less',
                  'Show less'
                )
              : ftlMsgResolver.getMsg(
                  'sync-data-collection-show-more',
                  'Show more'
                )}
          </button>
        )}
      </div>
      <ItemActions {...actions} />
    </li>
  );
});

export const SyncDataCollection = ({
  collection,
  items,
  status,
  hasMore,
  isLoadingMore = false,
  unreadable = 0,
  onBack,
  onRetry,
  onLoadMore,
  onDeleteItems,
  onDeleteCollection,
  onReveal,
  localizedNotice,
  isNoticeError = false,
  onDismissNotice,
}: SyncDataCollectionProps) => {
  const ftlMsgResolver = useFtlMsgResolver();
  const name = useCollectionName()(collection.name);
  const itemCount = useItemCount();
  const [selected, setSelected] = useState<Set<string>>(new Set());
  const [query, setQuery] = useState('');
  const [revealed, setRevealed] = useState<{ id: string; value: string }>();
  const [revealFailedId, setRevealFailedId] = useState<string>();
  const [keepFilter, setKeepFilter] = useState(false);
  // The control that takes focus after a delete: a row by `id`, or the select-all checkbox.
  const [focusFallback, setFocusFallback] = useState<{ id?: string }>();
  const selectAllRef = useRef<HTMLInputElement>(null);
  const revealCall = useRef(0);
  // The app header is sticky too, and no style gives its height.
  const [stickyTop, setStickyTop] = useState(0);
  useEffect(() => {
    const header = document.querySelector('header');
    if (!header) return;
    // The place where the header sticks, which is not its place before a scroll.
    const update = () =>
      setStickyTop(
        (parseFloat(getComputedStyle(header).top) || 0) + header.offsetHeight
      );
    update();
    if (typeof ResizeObserver === 'undefined') return;
    // The header can change its height after the first render.
    const observer = new ResizeObserver(update);
    observer.observe(header);
    return () => observer.disconnect();
  }, []);

  // The list can wait for the input, so a key press does not wait for a long list.
  const needle = useDeferredValue(query).trim().toLocaleLowerCase();
  const visible = useMemo(
    () =>
      needle
        ? items.filter((item) =>
            [item.title, item.subtitle, item.detail].some((text) =>
              text?.toLocaleLowerCase().includes(needle)
            )
          )
        : items,
    [items, needle]
  );
  const shown = useMemo(
    () => (needle ? new Set(visible) : undefined),
    [visible, needle]
  );
  // Only visible items count as selected, so a delete never takes an item that the filter hides.
  const selectable = visible.filter((item) => item.deletable);
  const selectedIds = selectable
    .filter((item) => selected.has(item.id))
    .map((item) => item.id);
  const allSelected =
    selectable.length > 0 && selectedIds.length === selectable.length;
  const someSelected = selectedIds.length > 0 && !allSelected;
  const showFilter =
    keepFilter || hasMore || items.length >= FILTER_MIN_ITEMS || !!query;
  // A delete can make the list short, and the filter must not go away under the user.
  if (showFilter && !keepFilter) {
    setKeepFilter(true);
  }
  if (revealed && !visible.some((item) => item.id === revealed.id)) {
    setRevealed(undefined);
  }

  // The callbacks of the rows read the last render here, so each keeps one identity.
  const latest = useRef({ visible, onDismissNotice, onDeleteItems, onReveal });
  useLayoutEffect(() => {
    latest.current = { visible, onDismissNotice, onDeleteItems, onReveal };
  });

  useEffect(() => {
    if (selectAllRef.current) selectAllRef.current.indeterminate = someSelected;
  }, [someSelected]);

  useEffect(() => {
    if (!revealed) return;
    const timer = setTimeout(() => setRevealed(undefined), REVEAL_MS);
    return () => clearTimeout(timer);
  }, [revealed]);

  useEffect(() => {
    if (!localizedNotice || isNoticeError) return;
    const timer = setTimeout(
      () => latest.current.onDismissNotice?.(),
      NOTICE_MS
    );
    return () => clearTimeout(timer);
  }, [localizedNotice, isNoticeError]);

  const toggle = (ids: string[], on: boolean) => {
    latest.current.onDismissNotice?.();
    setSelected((prev) => {
      const next = new Set(prev);
      ids.forEach((id) => (on ? next.add(id) : next.delete(id)));
      return next;
    });
  };
  const toggleRow = useCallback(
    (id: string, on: boolean) => toggle([id], on),
    []
  );

  const reveal = useCallback(async (id: string) => {
    const call = ++revealCall.current;
    setRevealed(undefined);
    setRevealFailedId(undefined);
    const value = await latest.current.onReveal(id);
    if (call !== revealCall.current) return;
    if (value === undefined) {
      setRevealFailedId(id);
    } else {
      setRevealed({ id, value });
    }
  }, []);

  const hide = useCallback(() => {
    revealCall.current++;
    setRevealed(undefined);
  }, []);

  const deleteRow = useCallback((id: string, button: HTMLElement) => {
    // Safari does not focus a button on click, and the dialog returns focus to the focused control.
    button.focus({ preventScroll: true });
    const { visible } = latest.current;
    const index = visible.findIndex((item) => item.id === id);
    const next =
      visible.slice(index + 1).find((item) => item.deletable) ??
      visible
        .slice(0, index)
        .reverse()
        .find((item) => item.deletable);
    setFocusFallback(next && { id: next.id });
    latest.current.onDeleteItems([id]);
  }, []);

  // The status is always in the page, so a screen reader speaks the text when it arrives. The icon shows that the text is a result and not the label of the checkbox.
  // Beside the count of a selection, the narrow width has room for the text only.
  const noticeIcon = `w-4 h-4 shrink-0 ${selectedIds.length > 0 ? 'hidden mobileLandscape:block' : ''}`;
  const notice = (className: string) => (
    <>
      <p
        role="status"
        className={`${className} text-xs leading-4 text-deemphasized empty:hidden`}
      >
        {!isNoticeError && localizedNotice && (
          <>
            <CheckIcon
              className={`${noticeIcon} text-icon-success`}
              aria-hidden
            />
            <span className="line-clamp-3">{localizedNotice}</span>
          </>
        )}
      </p>
      {isNoticeError && localizedNotice && (
        <p
          role="alert"
          className={`${className} text-xs leading-4 text-red-700 dark:text-red-400 nova:text-error`}
        >
          <WarningIcon className={noticeIcon} aria-hidden />
          <span className="line-clamp-3">{localizedNotice}</span>
        </p>
      )}
    </>
  );
  // The narrow width shows the short text, or no text beside a notice. The full text stays the name of the checkbox.
  const selectAllText = (
    full: React.ReactNode,
    short?: [id: string, text: string]
  ) =>
    short || localizedNotice ? (
      <>
        <span className="sr-only mobileLandscape:not-sr-only mobileLandscape:truncate">
          {full}
        </span>
        {short && !localizedNotice && (
          <FtlMsg id={short[0]}>
            <span className="truncate mobileLandscape:hidden" aria-hidden>
              {short[1]}
            </span>
          </FtlMsg>
        )}
      </>
    ) : (
      <span className="truncate">{full}</span>
    );

  // A collection that is small enough loads in full without user action.
  const isLoadingAll =
    hasMore && isLoadingMore && collection.count <= LOAD_ALL_MAX_ITEMS;

  const matches = `${formatCount(visible.length)} of ${formatCount(items.length)}`;
  const [matchesId, matchesText] = isLoadingAll
    ? [
        'sync-data-collection-matches-loading',
        `${matches} loaded items match. Still loading…`,
      ]
    : hasMore
      ? ['sync-data-collection-matches', `${matches} loaded items match`]
      : ['sync-data-collection-matches-all', `${matches} items match`];
  const [filterId, filterText] = hasMore
    ? ['sync-data-collection-filter', 'Filter loaded items']
    : ['sync-data-collection-filter-all', 'Filter items'];

  const filterStatus = needle ? (
    <FtlMsg
      id={matchesId}
      vars={{ shown: visible.length, loaded: items.length }}
    >
      <span>{matchesText}</span>
    </FtlMsg>
  ) : hasMore ? (
    <>
      {isLoadingAll ? (
        <>
          {/* A screen reader gets one text for the load, not a new count for each page. */}
          <FtlMsg
            id="sync-data-collection-loading-all"
            vars={{ loaded: items.length, total: collection.count }}
          >
            <span className="whitespace-nowrap" aria-hidden>
              {`Loading ${formatCount(items.length)} of ${formatCount(collection.count)}…`}
            </span>
          </FtlMsg>
          <FtlMsg id="sync-data-loading">
            <span className="sr-only">Loading your synced data…</span>
          </FtlMsg>
        </>
      ) : (
        <FtlMsg
          id="sync-data-collection-loaded"
          vars={{ loaded: items.length, total: collection.count }}
        >
          <span className="whitespace-nowrap">
            {`${formatCount(items.length)} of ${formatCount(collection.count)} loaded`}
          </span>
        </FtlMsg>
      )}
      {/* One line at each width, so the list has the place that the skeleton gave it. */}
      <span className="hidden mobileLandscape:inline">
        {' · '}
        <FtlMsg id="sync-data-collection-filter-hint">
          <span>The filter searches only the items that are loaded.</span>
        </FtlMsg>
      </span>
    </>
  ) : (
    <FtlMsg id="sync-data-collection-filter-hint-all">
      <span>The filter searches all of the items.</span>
    </FtlMsg>
  );

  const showDeleteAll =
    status === 'ready' &&
    canDeleteCollection(collection.name) &&
    (collection.count > 0 || collection.usageKb > 0);

  const note = collection.canDeleteItems ? (
    <FtlMsg id="sync-data-collection-item-delete-note">
      <p className="mb-2 text-sm">
        When you delete an item or a selection here, each of your devices also
        deletes it the next time that it syncs.
      </p>
    </FtlMsg>
  ) : (
    <FtlMsg id="sync-data-collection-no-item-delete">
      <p className="mb-3 text-sm text-deemphasized">
        You can’t delete these items one at a time. You can delete all of them
        from the server.
      </p>
    </FtlMsg>
  );

  return (
    <SyncDataCard
      localizedTitle={name}
      localizedBackButtonTitle={ftlMsgResolver.getMsg(
        'sync-data-collection-back',
        'Back to synced data'
      )}
      {...{ onBack }}
    >
      <p className="flex flex-wrap gap-x-3 mb-4 text-sm text-deemphasized">
        {/* A size with a count of 0 is data that the server does not count. */}
        {(collection.count > 0 || collection.usageKb === 0) && (
          <span>{itemCount(collection.count, collection.name)}</span>
        )}
        <span>{formatSize(collection.usageKb)}</span>
        <FtlMsg
          id="sync-data-last-synced"
          vars={{ date: formatDate(collection.modified) }}
        >
          <span>{`Last synced ${formatDate(collection.modified)}`}</span>
        </FtlMsg>
      </p>

      {status === 'loading' && (
        <SyncDataSkeleton
          view="collection"
          rows={Math.max(1, Math.min(collection.count, SKELETON_MAX_ROWS))}
          hasFilter={collection.count >= FILTER_MIN_ITEMS}
          hasToolbar={collection.canDeleteItems}
        >
          {note}
        </SyncDataSkeleton>
      )}

      {status === 'error' && (
        <>
          <Banner
            type="error"
            className="mt-0"
            iconAlignClassName="self-start"
            content={{
              localizedHeading: ftlMsgResolver.getMsg(
                'sync-data-collection-error-heading',
                'We couldn’t load these items'
              ),
              localizedDescription: ftlMsgResolver.getMsg(
                'sync-data-error-description',
                'Nothing was changed. Try again in a moment.'
              ),
            }}
          />
          <div className="flex mt-2">
            <FtlMsg id="sync-data-retry">
              <button
                type="button"
                className="cta-primary cta-base-p mobileLandscape:w-auto"
                onClick={onRetry}
              >
                Try again
              </button>
            </FtlMsg>
          </div>
        </>
      )}

      {status === 'ready' && items.length === 0 && (
        <div className="py-10 text-center">
          <CollectionIcon
            name={collection.name}
            className="w-10 h-10 mx-auto mb-4 text-deemphasized"
          />
          <FtlMsg id="sync-data-collection-empty-heading">
            <h2 className="font-header font-heading text-lg mb-2">
              Nothing to show
            </h2>
          </FtlMsg>
          {unreadable > 0 ? (
            <FtlMsg
              id="sync-data-collection-empty-unreadable"
              vars={{ count: unreadable }}
            >
              <p className="text-deemphasized max-w-md mx-auto mb-6">
                {unreadable === 1
                  ? '1 item is on Mozilla’s servers, but this page can’t read it.'
                  : `${formatCount(unreadable)} items are on Mozilla’s servers, but this page can’t read them.`}
              </p>
            </FtlMsg>
          ) : (
            <FtlMsg id="sync-data-collection-empty-description">
              <p className="text-deemphasized max-w-md mx-auto mb-6">
                Mozilla’s servers hold no items of this type that this page can
                show.
              </p>
            </FtlMsg>
          )}
          <FtlMsg id="sync-data-collection-back">
            <button
              type="button"
              className="cta-neutral cta-base-p min-h-11 mobileLandscape:w-auto"
              onClick={onBack}
            >
              Back to synced data
            </button>
          </FtlMsg>
        </div>
      )}

      {status === 'ready' && items.length > 0 && (
        <>
          {showFilter && (
            <div className="mb-3">
              <input
                type="search"
                value={query}
                onChange={(e) => {
                  onDismissNotice?.();
                  setQuery(e.target.value);
                }}
                className="w-full min-w-0 min-h-11 px-3 py-2 rounded nova:rounded-lg border border-interactive bg-box text-default placeholder:text-deemphasized focus-visible-default"
                placeholder={ftlMsgResolver.getMsg(filterId, filterText)}
                aria-label={ftlMsgResolver.getMsg(filterId, filterText)}
              />
              {/* The height stays when the text is absent, so the list does not move while the user types. */}
              <p
                role="status"
                className="mt-1 min-h-4 text-xs leading-4 text-deemphasized"
              >
                {filterStatus}
              </p>
            </div>
          )}

          {note}

          {/* The selection bar sticks only inside this box, so it stops at the end of the list. */}
          <div>
            {collection.canDeleteItems ? (
              <div
                className="sticky z-[1] pt-1 pb-2 bg-box"
                style={{ top: stickyTop }}
                // A filter without a match leaves no band above its message.
                hidden={visible.length === 0 && !localizedNotice}
              >
                {/* The height has room for the delete button, so the list does not move when a selection starts. A bar with nothing to select keeps its place and does not show. */}
                <div
                  className={`flex items-center gap-x-2 min-h-14 ps-4 pe-2 rounded-lg nova:rounded-xl border border-transparent bg-canvas text-sm ${selectable.length === 0 && !localizedNotice ? 'invisible' : ''}`}
                >
                  {/* Beside a notice, the target takes the padding of the bar, so the notice has more room. */}
                  <label
                    className={`flex items-center gap-3 min-w-11 min-h-11 cursor-pointer ${localizedNotice ? 'shrink-0 -ms-4 ps-4' : 'flex-1'} ${selectable.length === 0 ? 'invisible' : ''}`}
                  >
                    <input
                      ref={selectAllRef}
                      id={
                        focusFallback && !focusFallback.id
                          ? SYNC_DATA_FOCUS_FALLBACK_ID
                          : undefined
                      }
                      type="checkbox"
                      className={checkboxClassName}
                      checked={allSelected}
                      disabled={selectable.length === 0}
                      onChange={() =>
                        toggle(
                          selectable.map((item) => item.id),
                          !allSelected
                        )
                      }
                    />
                    {needle
                      ? selectAllText(
                          <FtlMsg
                            id="sync-data-collection-select-all-shown"
                            vars={{ shown: visible.length }}
                          >
                            <span>{`Select all ${formatCount(visible.length)} shown`}</span>
                          </FtlMsg>,
                          [
                            'sync-data-collection-select-all-shown-short',
                            'Select all shown',
                          ]
                        )
                      : hasMore
                        ? selectAllText(
                            <FtlMsg
                              id="sync-data-collection-select-all-loaded"
                              vars={{ loaded: items.length }}
                            >
                              <span>{`Select all ${formatCount(items.length)} loaded`}</span>
                            </FtlMsg>,
                            ['sync-data-collection-select-all', 'Select all']
                          )
                        : selectAllText(
                            <FtlMsg id="sync-data-collection-select-all">
                              <span>Select all</span>
                            </FtlMsg>
                          )}
                  </label>
                  {/* In the place of the label text and after a line, so the bar keeps its height and the result does not read as the label. */}
                  {notice(
                    'flex-1 min-w-0 flex items-center gap-1.5 ps-2 border-s border-default'
                  )}
                  <p role="status" className="sr-only">
                    <FtlMsg
                      id="sync-data-collection-selected"
                      vars={{ count: selectedIds.length }}
                    >
                      <span>{`${formatCount(selectedIds.length)} selected`}</span>
                    </FtlMsg>
                  </p>
                  {selectedIds.length > 0 && (
                    <button
                      type="button"
                      className="cta-caution flex items-center gap-1.5 min-h-11 py-2 px-3 mobileLandscape:px-4 w-auto shrink-0 whitespace-nowrap"
                      onClick={(e) => {
                        e.currentTarget.focus({ preventScroll: true });
                        setFocusFallback({});
                        onDeleteItems(selectedIds);
                      }}
                    >
                      {/* The narrow layout shows an icon and the count, and the name stays the text. */}
                      <DeleteIcon
                        className="w-5 h-5 mobileLandscape:hidden"
                        aria-hidden
                      />
                      <FtlMsg
                        id="sync-data-collection-delete-selected"
                        vars={{ count: selectedIds.length }}
                      >
                        <span className="sr-only mobileLandscape:not-sr-only">
                          {`Delete selected (${selectedIds.length})`}
                        </span>
                      </FtlMsg>
                      <span
                        className="font-semibold mobileLandscape:hidden"
                        aria-hidden
                      >
                        {formatCount(selectedIds.length)}
                      </span>
                    </button>
                  )}
                </div>
              </div>
            ) : (
              <div
                className="sticky z-[1] flex bg-box [&>p]:px-4 [&>p]:py-2"
                style={{ top: stickyTop }}
              >
                {notice('flex-1 min-w-0 flex items-center gap-1.5')}
              </div>
            )}

            {visible.length === 0 && (
              <FtlMsg
                id={
                  hasMore
                    ? 'sync-data-collection-no-matches'
                    : 'sync-data-collection-no-matches-all'
                }
              >
                <p
                  className={`${syncDataListClassName} px-4 py-10 text-center text-deemphasized`}
                >
                  {hasMore
                    ? 'No loaded items match your filter.'
                    : 'No items match your filter.'}
                </p>
              </FtlMsg>
            )}
            <ul className={syncDataListClassName} hidden={visible.length === 0}>
              {items.map((item) => (
                <Row
                  key={item.id}
                  {...{ item }}
                  collectionName={collection.name}
                  canDeleteItems={collection.canDeleteItems}
                  hidden={!!shown && !shown.has(item)}
                  checked={selected.has(item.id)}
                  secret={revealed?.id === item.id ? revealed.value : undefined}
                  revealFailed={revealFailedId === item.id}
                  isFocusFallback={focusFallback?.id === item.id}
                  onToggle={toggleRow}
                  onDelete={deleteRow}
                  onReveal={reveal}
                  onHide={hide}
                />
              ))}
              {/* A screen reader has the text of the filter status for the load. */}
              {isLoadingAll && (
                <li
                  className={`${syncDataRowClassName} flex items-center justify-center gap-2 py-3 text-sm text-deemphasized`}
                  aria-hidden
                >
                  <LoadingSpinner imageClassName="w-4 h-4 animate-spin" />
                  <FtlMsg id="sync-data-collection-loading-more">
                    <span>Loading more…</span>
                  </FtlMsg>
                </li>
              )}
            </ul>
          </div>

          {hasMore && !isLoadingAll && (
            <div className="flex flex-col items-center gap-3 mt-4">
              {collection.count > LOAD_ALL_MAX_ITEMS && (
                <FtlMsg id="sync-data-collection-too-large">
                  <p className="text-xs text-deemphasized text-center">
                    This list is too large to load in full. The filter searches
                    only the items that are loaded.
                  </p>
                </FtlMsg>
              )}
              {/* The padding has room for the spinner, so the button keeps its width while it is busy. */}
              <button
                type="button"
                className="cta-neutral cta-base-p relative w-auto min-h-11 px-10"
                onClick={onLoadMore}
                disabled={isLoadingMore}
                aria-busy={isLoadingMore}
              >
                <FtlMsg id="sync-data-collection-load-more">
                  <span>Load more</span>
                </FtlMsg>
                {isLoadingMore && (
                  <LoadingSpinner
                    className="absolute end-3 inset-y-0 flex items-center"
                    imageClassName="w-4 h-4 animate-spin"
                  />
                )}
              </button>
            </div>
          )}
        </>
      )}

      {status === 'ready' && unreadable > 0 && items.length > 0 && (
        <FtlMsg
          id="sync-data-collection-unreadable"
          vars={{ count: unreadable }}
        >
          <p className="mt-3 text-xs text-deemphasized text-center">
            {unreadable === 1
              ? '1 item can’t be read on this page'
              : `${formatCount(unreadable)} items can’t be read on this page`}
          </p>
        </FtlMsg>
      )}

      {showDeleteAll && (
        <section className="mt-8 pt-6 border-t border-default nova:border-deemphasized">
          <FtlMsg id="sync-data-collection-delete-all-heading">
            <h2 className="font-header font-heading text-lg">Server copy</h2>
          </FtlMsg>
          <FtlMsg id="sync-data-collection-delete-all-description">
            <p className="mt-1 mb-4 text-sm text-deemphasized">
              This deletes only the copy on Mozilla’s servers. Your devices keep
              their data and can upload it again.
            </p>
          </FtlMsg>
          <FtlMsg id="sync-data-delete-from-server">
            <button
              type="button"
              className="cta-neutral cta-base-p min-h-11 mobileLandscape:w-auto"
              onClick={onDeleteCollection}
            >
              Delete from server
            </button>
          </FtlMsg>
        </section>
      )}
    </SyncDataCard>
  );
};

export default SyncDataCollection;
