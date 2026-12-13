---
title: A drag that zooms keeps the pressed time under the pointer, and pans sideways at once
kind: behaviour-change
affects:
  - usage
---

On the rail's timeline, the Gantt chart, a metric's chart, the project map and Home's goal chart, the time under the point where a drag started now stays under the pointer while the drag zooms. Dragging up or down changes how much time is shown, with the pressed time staying where the pointer is, and dragging sideways in the same drag moves through time, both together, so that a diagonal drag zooms and pans in one motion. Before, the zoom was about the pointer's current place, and Home's goal chart zoomed about the start of its window. Home's metric faces no longer swipe along when the drag is on the goal chart.
