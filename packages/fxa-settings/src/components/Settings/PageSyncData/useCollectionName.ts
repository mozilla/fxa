/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

import { useFtlMsgResolver } from '../../../models';
import { formatCount } from './format';
import { isKnownCollection, KnownCollection } from './types';

const FALLBACK_NAMES: Record<KnownCollection, string> = {
  bookmarks: 'Bookmarks',
  history: 'History',
  tabs: 'Open tabs',
  passwords: 'Passwords',
  addresses: 'Addresses',
  creditcards: 'Payment methods',
  addons: 'Add-ons',
  forms: 'Form history',
};

// `%` stands for the count. The first text is for one item.
const FALLBACK_COUNTED: Record<KnownCollection, [string, string]> = {
  bookmarks: ['% bookmark', '% bookmarks'],
  history: ['% history entry', '% history entries'],
  tabs: ['open tabs of % device', 'open tabs of % devices'],
  passwords: ['% password', '% passwords'],
  addresses: ['% address', '% addresses'],
  creditcards: ['% payment method', '% payment methods'],
  addons: ['% add-on', '% add-ons'],
  forms: ['% form history entry', '% form history entries'],
};

/** Returns a function that gives a count with the collection as a noun inside a sentence, for example "12 bookmarks". */
export const useCountedName = () => {
  const ftlMsgResolver = useFtlMsgResolver();
  return (name: string, count: number) => {
    const known = isKnownCollection(name);
    const [one, other] = known
      ? FALLBACK_COUNTED[name]
      : [`% “${name}” item`, `% “${name}” items`];
    return ftlMsgResolver.getMsg(
      known ? `sync-data-counted-${name}` : 'sync-data-counted-other',
      (count === 1 ? one : other).replace('%', formatCount(count)),
      { count, collection: name }
    );
  };
};

/** Returns a function that gives the size of a collection as a count, for example "12 items". Open tabs have one record for each device. */
export const useItemCount = () => {
  const ftlMsgResolver = useFtlMsgResolver();
  return (count: number, name?: string) => {
    const [id, one, other] =
      name === 'tabs'
        ? ['sync-data-device-count', 'device', 'devices']
        : ['sync-data-item-count', 'item', 'items'];
    return ftlMsgResolver.getMsg(
      id,
      `${formatCount(count)} ${count === 1 ? one : other}`,
      { count }
    );
  };
};

/** Returns a function that gives the localized name of a known collection, or the raw name of any other. */
export const useCollectionName = () => {
  const ftlMsgResolver = useFtlMsgResolver();
  return (name: string) =>
    isKnownCollection(name)
      ? ftlMsgResolver.getMsg(
          `sync-data-collection-${name}`,
          FALLBACK_NAMES[name]
        )
      : name;
};
