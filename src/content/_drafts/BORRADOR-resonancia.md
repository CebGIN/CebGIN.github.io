---
title: "How we built Resonancia, a 3D Godot adventure, in six weeks"
description: "Draft process note: scope, team split, combat programming, 2,095 automated checks and what we cut from a 3D student game."
date: 2026-12-14
tags: ["godot", "gamedev", "3d", "process"]
lang: en
draft: true
---

*Draft — publish only after confirming with Rebecca Saras. Source and build links will be added when the final game page is public.*

Resonancia was the final project of Desarrollo de Videojuegos at Universidad Rafael Urdaneta: a third-person 3D adventure with exploration, two-weapon combat (saber and blaster) and light/illusion puzzles, built in Godot 4.8 with Rebecca Saras between November and December 2026.

## Scope first

The GDD (v2.0, 30 pages) defined a 35–43 minute MVP across three worlds: a dreamlike forest, an orbital station and the origin planet. That constraint shaped everything else: 3 worlds, 2 bodies plus an orb, 16 checkpoints, drones, turrets, constructs and a mini-boss, win/lose screens and atomic save.

Cutting features early was not failure — it was the only reason the rest got finished.

## How we split the work

- **Cebrián (me):** 3D character modeling, rigging and skinning, and the third-person combat system: animation tree, finite state machine, hitboxes/hurtboxes, raycasting, saber and blaster, guard, parry and dodge. Also the GDD, architecture documentation and retrospective alongside Rebecca.
- **Rebecca Saras:** puzzle design, dimensional progression, UI and audio.

The repository shows 177 commits, 163 GDScript files and 98 scenes. Every system lived in a documented place so the other could pick it up without a meeting.

## What "done" meant

We treated tests as part of the game: the suite reached **2,095 automated checks** by the end, plus manual playthroughs of the full route. The retrospective (12 pages) was as much a deliverable as the Windows build.

## What I would change next time

1. Model and rig with final proportions earlier; re-rigging mid-combat work costs more than it looks.
2. Keep a short "feel" log during playtests instead of trying to remember adjustments at the end.
3. Budget a buffer week for export and packaging on Windows.

*The final build, GDD and retrospective can be shared on request once permissions are confirmed.*
