## Manage synced data: dialogs that confirm a delete

sync-data-confirm-deleting = Deleting…
# Shown above the buttons while a delete of many items runs
# $deleted (Number) - the number of items that are deleted so far
# $total (Number) - the number of items to delete
sync-data-confirm-deleted-progress = Deleted { $deleted } of { $total }…

# Shown in place of the confirmation when the selection has more items than one delete takes
sync-data-confirm-too-many-heading = Too many items selected
# "Delete from server" is the label of a button. Use the text of sync-data-delete-from-server.
# $max (Number) - the largest number of items that one delete takes
sync-data-confirm-too-many-description = You can delete { $max } items at one time. Select fewer items. To delete all of the server copy, use “Delete from server” below the list.

# $title (String) - the title of the item to delete, for example a page title or a website address
sync-data-confirm-item-heading = Delete “{ $title }”?
# $items (String) - a count with a type of synced data, for example "12 bookmarks"
sync-data-confirm-items-heading = Delete { $items }?
# Button that confirms the delete of one item or of a selection of items
sync-data-confirm-delete-button = Delete
# $count (Number) - the number of items to delete
sync-data-confirm-items-description = { $count ->
  [one] This deletes the item from { -brand-mozilla }’s servers. Each of your devices also deletes it the next time that it syncs.
  *[other] This deletes the items from { -brand-mozilla }’s servers. Each of your devices also deletes them the next time that it syncs.
}
sync-data-confirm-no-undo = You can’t undo this.

# $collection (String) - the name of a type of synced data, for example "Bookmarks"
sync-data-confirm-collection-heading = Delete { $collection } from the server?
# Used for a type of data that has no localized name
# $collection (String) - the technical name of a type of synced data, for example "prefs"
sync-data-confirm-collection-heading-other = Delete “{ $collection }” data from the server?
sync-data-confirm-collection-description = This deletes only the copy on { -brand-mozilla }’s servers. Your devices keep their data. Devices that still sync can upload this data again, so sign out of Sync on them first.
