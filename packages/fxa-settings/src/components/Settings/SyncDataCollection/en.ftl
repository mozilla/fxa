## Manage synced data: the items of one type of data

sync-data-collection-back = Back to synced data
sync-data-collection-error-heading = We couldn’t load these items

sync-data-collection-empty-heading = Nothing to show
sync-data-collection-empty-description = { -brand-mozilla }’s servers hold no items of this type that this page can show.
# Shown in place of the list when the page can read none of the items
# $count (Number) - the number of items that the page loaded and cannot read
sync-data-collection-empty-unreadable = { $count ->
  [one] { $count } item is on { -brand-mozilla }’s servers, but this page can’t read it.
  *[other] { $count } items are on { -brand-mozilla }’s servers, but this page can’t read them.
}

sync-data-collection-no-item-delete = You can’t delete these items one at a time. You can delete all of them from the server.

# Placeholder and label of the search field. It filters the items that the page loaded so far.
sync-data-collection-filter = Filter loaded items
# The same field when the page loaded each item of the list
sync-data-collection-filter-all = Filter items
sync-data-collection-filter-hint = The filter searches only the items that are loaded.
# Shown when the page loaded each item of the list
sync-data-collection-filter-hint-all = The filter searches all of the items.
# Shown below a list that has too many items to load without user action
sync-data-collection-too-large = This list is too large to load in full. The filter searches only the items that are loaded.
# $shown (Number) - the number of items that match the filter
# $loaded (Number) - the number of items that the page loaded so far
sync-data-collection-matches = { $shown } of { $loaded } loaded items match
# Shown while the page loads the rest of the list without user action
# $shown (Number) - the number of items that match the filter
# $loaded (Number) - the number of items that the page loaded so far
sync-data-collection-matches-loading = { $shown } of { $loaded } loaded items match. Still loading…
# Shown when the page loaded each item of the list
# $shown (Number) - the number of items that match the filter
# $loaded (Number) - the number of items in the list
sync-data-collection-matches-all = { $shown } of { $loaded } items match
sync-data-collection-no-matches = No loaded items match your filter.
# Shown when the page loaded each item of the list
sync-data-collection-no-matches-all = No items match your filter.

sync-data-collection-select-all = Select all
# Label of the select-all checkbox when the server has more items than the page loaded
# $loaded (Number) - the number of items that the page loaded so far
sync-data-collection-select-all-loaded = Select all { $loaded } loaded
# Label of the select-all checkbox while a filter is active
# $shown (Number) - the number of items that match the filter
sync-data-collection-select-all-shown = Select all { $shown } shown
# Short label of the same checkbox on a narrow screen. Keep it short.
sync-data-collection-select-all-shown-short = Select all shown
# Shows how many items the page loaded so far. "Select all" selects only these items.
# $loaded (Number) - the number of items that the page loaded so far
# $total (Number) - the number of items of this type on the server
sync-data-collection-loaded = { $loaded } of { $total } loaded
# Shown while the page loads the rest of the list without user action
# $loaded (Number) - the number of items that the page loaded so far
# $total (Number) - the number of items of this type on the server
sync-data-collection-loading-all = Loading { $loaded } of { $total }…
# Shown with a spinner at the end of the list during the same load
sync-data-collection-loading-more = Loading more…
# $count (Number) - the number of selected items
sync-data-collection-selected = { $count } selected
# $count (Number) - the number of selected items
sync-data-collection-delete-selected = Delete selected ({ $count })

# Shown above the list of items that the user can delete
sync-data-collection-item-delete-note = When you delete an item or a selection here, each of your devices also deletes it the next time that it syncs.

# Label and tooltip of the delete button of one item
sync-data-collection-delete-item = Delete
# Screen reader label of the same button
# $title (String) - the title of the item, for example a page title or a website address
sync-data-collection-delete-item-named = Delete { $title }

# Button on an item whose title or address is cut. It shows all of the text, or cuts it again.
sync-data-collection-show-more = Show more
sync-data-collection-show-less = Show less

# Shown on an item that has no delete control
sync-data-collection-folder-hint = Folders can’t be deleted here
sync-data-collection-item-hint = This item can’t be deleted here

# Labels of the fields of a saved password or a payment method
sync-data-collection-field-username = Username
sync-data-collection-field-password = Password
sync-data-collection-field-card-number = Card number

# Tooltips of the button that shows or hides a password or a card number
sync-data-collection-show = Show
sync-data-collection-hide = Hide
# Screen reader labels of the same button
# $title (String) - the website address of the saved password, or the name on the card
sync-data-collection-show-password = Show password for { $title }
sync-data-collection-hide-password = Hide password for { $title }
sync-data-collection-show-card = Show card number for { $title }
sync-data-collection-hide-card = Hide card number for { $title }
# Shown in place of a password or a card number that the page cannot decrypt
sync-data-collection-reveal-error = Can’t show this value

sync-data-collection-load-more = Load more

# Explains a difference between the count of items and the rows that show
# $count (Number) - the number of items that the page loaded and cannot read
sync-data-collection-unreadable = { $count ->
  [one] { $count } item can’t be read on this page
  *[other] { $count } items can’t be read on this page
}

sync-data-collection-delete-all-heading = Server copy
sync-data-collection-delete-all-description = This deletes only the copy on { -brand-mozilla }’s servers. Your devices keep their data and can upload it again.
