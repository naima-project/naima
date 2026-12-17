---
title: naima ui opens a naima-codegen study whose codegen.toml declares no [systems.groups]
kind: fix
affects:
  - usage
---

A naima-codegen project may leave out `[systems.groups]`: naima-codegen then makes one
group of its own, named after it, for every instance under `model/instances/`. The
Models tab now does the same. Such a study opens on its first instance by name, and
steps and checks that instance's system (`generated/model/systems/<instance>-refined.mcrl2`).
Before, the study was refused with "its codegen.toml declares no [systems.groups]".
