---
title: A tool installed in the user's own tools folder is found when NAIMA_TOOLS names another
kind: fix
affects:
  - usage
---

Where Naima looks for an installed tool was only the folder NAIMA_TOOLS names, when it is set. A host whose command sets it to a folder of its own (as a Windows
host's does) did not see Node or Bun installed in the user's own folder, and the gate said Bun was not on the machine. Naima now looks in the folder NAIMA_TOOLS
names first and then in the user's own tools folder; it still never looks on PATH, and the folder NAIMA_TOOLS names wins when both hold the tool.
