---
title: "Why I built a console UI engine in C++17"
description: "The short version of how GuayabaTUIEngine went from a student console app to a small scene-tree engine reused by three tools."
date: 2026-12-10
tags: ["cpp", "engine", "tui", "process"]
lang: en
---

Most of my projects start with a small annoyance. For GuayabaTUIEngine it was this: I liked building tools that live in the terminal, but every new one turned into a copy of the same input loop, the same box-drawing code and the same focus bugs.

So I stopped copying and started extracting.

## The first decision: a scene tree, not a framework

I wanted the engine to feel closer to a tiny game engine than to a widget toolkit. The main piece is a tree of nodes: a root node owns children, and a `NodeRef` points at them without reference-counting cycles. Controls, labels, inputs and lists are all nodes built on top of the same primitives.

Ownership is one rule: a node belongs to whoever created it until it is handed to the tree, and to the tree from that moment on. That sentence went into the README because it prevents almost every lifetime question that came up later.

## What I added only when a real tool needed it

Features did not arrive in the order of a design document. They arrived like this:

1. **Focus and input** — needed the moment buttons appeared.
2. **Themes and colours** — needed when I wanted the same scene to look readable on dark terminals.
3. **Tabs and overlays** — needed by GuayabaArduinoTUI, which has four tabs and modal confirmations.
4. **Async-friendly jobs** — the interface should never freeze while a compiler runs.

That last one changed how I thought about the engine. The UI loop is just a loop; background work belongs to the application, and the application reports back through signals. Keeping that boundary clear made both sides smaller.

## What I would do differently

I would write the UI guide earlier. Most of the confusing parts were not in the code — they were in my head. Writing `docs/GUIA_UI.md` forced me to name things consistently, and the names then made the code easier to change.

The engine is still not "finished", and I am fine with that. Three tools use it now: a terminal process monitor, a memory/concurrency lab and an Arduino workspace. A tool is good when the next thing you build on it takes less time than the last one.

*Source: [GuayabaTUIEngine on GitHub](https://github.com/CebGIN/GuayabaTUIEngine).*
