---
title: Lists by release and topic, with the item beside them
kind: feature
affects:
  - usage
---

Bugs, Features, Tests, Properties and Waiting now show the list on the left and the item you choose on the right, each scrolling on its own. The arrow keys, or J
and K, move through the list and the item follows.

Over the list, each release shows how far it is. Press one to see only its items, or drag an item onto it to move it there. The release, the topic and the urgency
of an item can also be changed at the top of the item, and Undo (Cmd or Ctrl with Z) takes the last move back.

Bugs and Features are divided by topic when the project lists its topics as the values of the `area` field; otherwise every list is divided by release. An item can
have a short name (`shortName`) and one plain line (`plainLine`), which the lists show in place of its full title.

Every screen now uses the window's whole width, and Home, History and Metrics stand in cards that wrap. A screen whose data could not be read for a moment tries
again by itself. Two versions of Naima open on one project no longer show each other's data.

The two columns fill the window to its edges. One band over them holds the counts, the statuses, the search with its filters, and the releases, whose bars fill
from what is done. Every row has the same height, with a dot that shows how far the item is: an empty ring, half full, or full. The lists and the item beside them
use one scale of text sizes and spaces, and text is drawn as thin as in the platform's own windows. On every screen the search and the filters stand in the first
row, beside the title.
