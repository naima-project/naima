---
title: naima verify --host sends the commit once and asks the host once for all the properties of the call
kind: fix
affects:
  - usage
---

Verifying several properties on a host paid the send of the commit and the checkout there for each property, about 34 seconds every time, even for a property whose
run was already kept here.

The properties of one call now share one send and one checkout: the properties whose run is already kept here are not asked at all, the others are asked of the
host in a single call of its Naima, and nothing is sent when every run is kept. A property the host returned no run for, or a run that is not on what this
checkout has, is refused as before, each by itself; the runs that did come back are kept.
