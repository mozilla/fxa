## Manage synced data page

sync-data-page-title = Manage synced data
sync-data-back-to-settings = Back to settings
sync-data-loading = Loading your synced data…
sync-data-retry = Try again
sync-data-delete-all-link = Delete all synced data

sync-data-key-mismatch-heading = We can’t show this data
sync-data-key-mismatch-description = The { -brand-firefox } Sync data on { -brand-mozilla }’s servers was encrypted with a different key. This can happen after a password reset.
sync-data-key-mismatch-next = To upload your data with the current key, sign in to { -brand-firefox } on a device and sync. You can also delete the data that is on { -brand-mozilla }’s servers now.

# Shown on the password step after the page locked itself: after some minutes without input, when the browser tab was hidden, or when the last password entry is too old.
sync-data-locked-notice = This page locked to protect your data. Enter your password to continue.

sync-data-error-heading = We couldn’t load your synced data
sync-data-error-description = Nothing was changed. Try again in a moment.

## Names of the types of synced data

sync-data-collection-bookmarks = Bookmarks
sync-data-collection-history = History
sync-data-collection-tabs = Open tabs
sync-data-collection-passwords = Passwords
sync-data-collection-addresses = Addresses
sync-data-collection-creditcards = Payment methods
sync-data-collection-addons = Add-ons
sync-data-collection-forms = Form history

## A count with the type of synced data as a noun inside a sentence, for example "Delete 12 bookmarks"

# $count (Number) - the number of synced bookmarks
sync-data-counted-bookmarks = { $count ->
  [one] { $count } bookmark
  *[other] { $count } bookmarks
}
# $count (Number) - the number of synced history entries
sync-data-counted-history = { $count ->
  [one] { $count } history entry
  *[other] { $count } history entries
}
# $count (Number) - the number of devices that synced their open tabs
sync-data-counted-tabs = { $count ->
  [one] open tabs of { $count } device
  *[other] open tabs of { $count } devices
}
# $count (Number) - the number of synced passwords
sync-data-counted-passwords = { $count ->
  [one] { $count } password
  *[other] { $count } passwords
}
# $count (Number) - the number of synced addresses
sync-data-counted-addresses = { $count ->
  [one] { $count } address
  *[other] { $count } addresses
}
# $count (Number) - the number of synced payment methods
sync-data-counted-creditcards = { $count ->
  [one] { $count } payment method
  *[other] { $count } payment methods
}
# $count (Number) - the number of synced add-ons
sync-data-counted-addons = { $count ->
  [one] { $count } add-on
  *[other] { $count } add-ons
}
# $count (Number) - the number of synced form history entries
sync-data-counted-forms = { $count ->
  [one] { $count } form history entry
  *[other] { $count } form history entries
}
# $count (Number) - the number of synced items
# $collection (String) - the technical name of a type of synced data, for example "prefs"
sync-data-counted-other = { $count ->
  [one] { $count } “{ $collection }” item
  *[other] { $count } “{ $collection }” items
}

# Button that deletes one type of synced data from the server. The devices keep their copy.
sync-data-delete-from-server = Delete from server

## Counts and sizes, shared by the overview and the collection view

# $count (Number) - the number of synced items
sync-data-item-count = { $count ->
  [one] { $count } item
  *[other] { $count } items
}
# The size of the open tabs data. It has one entry for each device.
# $count (Number) - the number of devices that synced their open tabs
sync-data-device-count = { $count ->
  [one] { $count } device
  *[other] { $count } devices
}
# $date (String) - a localized date, for example "Jan 15, 2026"
sync-data-last-synced = Last synced { $date }

## Details of a synced item

sync-data-bookmark-type-bookmark = Bookmark
sync-data-bookmark-type-folder = Folder
sync-data-bookmark-type-query = Saved search
sync-data-bookmark-type-separator = Separator
sync-data-addon-enabled = Enabled
sync-data-addon-disabled = Disabled
# $date (String) - a localized date with the time or the year, for example "Jan 15, 12:00 PM" or "Jan 15, 2025"
sync-data-history-last-visit = Last visit { $date }
# $count (Number) - the number of tabs that are open on one device
sync-data-tabs-count = { $count ->
  [one] { $count } open tab
  *[other] { $count } open tabs
}

## Results of a delete or of a load, shown in an alert bar or in the narrow selection bar of a list. Keep them short.

sync-data-delete-items-success = Deleted. Your devices delete this at their next sync.
# $collection (String) - the name of a type of synced data, for example "Bookmarks"
sync-data-delete-collection-success = Deleted { $collection } from { -brand-mozilla }’s servers.
sync-data-delete-error = We couldn’t finish the delete. Try again later.
# Shown when the user selects more bookmarks than one delete can take
sync-data-delete-too-many = Nothing was deleted. Select fewer bookmarks.
# Shown when a delete of many items stops before the end
# $deleted (Number) - the number of items that were deleted
# $total (Number) - the number of items that the user selected
sync-data-delete-partial = Deleted { $deleted } of { $total }. The rest stay selected.
sync-data-load-more-error = We couldn’t load more items. Try again.
