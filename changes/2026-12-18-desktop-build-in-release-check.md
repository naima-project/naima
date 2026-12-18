---
title: The release check builds and runs the desktop app on Windows, and on macOS once a host is named
kind: behaviour-change
affects:
  - usage
---

The workshop's release check now has a run, `desktop-windows`, that builds the Tauri 2 desktop app on the Windows host, starts it in the desktop session and
waits for Home to answer through the sidecar (`naima stance-ui platforms --platforms windows`), and keeps its log. The macOS run is the same command for a macOS
host; no such host is declared yet, so it is not planned. The product's code is unchanged.
