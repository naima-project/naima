---
title: Naima has a stable and a beta channel; until 1.2.0 ships, installing gives the newest 1.2 beta
kind: feature
affects:
  - usage
---

The installers (`install.sh`, `install.ps1`) take `NAIMA_CHANNEL`, `stable` or `beta`. Without it the channel is beta while no stable release at or above 1.2.0
exists, and stable from then on, by a rule in the code, so the default changes by itself when 1.2.0 ships. `NAIMA_VERSION` alone gives the channel its suffix
shows.

A project records its channel in `naima.json` (`channel`) when it is installed or updated. On beta, `naima update` moves to the newest pre-release or release,
whichever is newer; on stable, to the newest stable release. `naima update --channel stable` and `--channel beta` switch, and `--check` says what a switch would
do. The daily update check and the update notice of `naima hello` follow the channel. A project locked to a stable release with no channel recorded stays
stable. `--pre` keeps working as a beta update for that run.
