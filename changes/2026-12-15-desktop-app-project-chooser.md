---
title: The desktop app opens a project chooser when it starts with no project
kind: fix
affects:
  - usage
---

Started from the Dock or the Finder, with no project folder given and no `NAIMA_PROJECT`, the desktop app stopped at once. It now opens its
window on a chooser: the projects Naima knows on this computer, the most recently opened first, and a field for the folder of any other
project. The project chosen opens in the window. A project that cannot be opened, the one chosen or the one the app was started on, shows
why in the chooser, which offers the choice again. The installed app gets the fix once it is built again with `naima ui --install-desktop`.
