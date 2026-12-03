---
title: A program whose path holds a space is run and granted like any other
kind: fix
affects:
  - usage
---

A plugin that declares a program by an absolute path with a space in it, such as Deno under a Windows user folder with a space in its name, is loaded, and the
launcher grants the program to run. Before, the launcher left such a program out of the grant, so the command that started it was refused. A suite's program in
the metrics plugin may be named the same way. A command line in place of a program, and a comma anywhere in the path, are still refused, each in one line.
