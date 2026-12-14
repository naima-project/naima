---
title: The Models tab chooses the solving method of each property's check by itself
kind: behaviour-change
affects:
  - usage
---

The checks from here in the Models tab no longer share one Symbolic switch. Each property gets its own method: solved on the fly, which stops as soon as the
verdict is known, where the space is enumerated; solved symbolically where the model has more states than were explored, or where the formula alternates least
and greatest fixed points over a large space. The row says which and why, and a select on the row lets the person pick the method for that property alone.
