---
title: "Wrapping a 45M-parameter agentic LLM as a Godot GDExtension"
description: "Notes from building NeedleForGodot: why the wrapper is small, what the GDScript API looks like and why tool calling is the interesting part."
date: 2026-12-08
tags: ["godot", "gdextension", "cpp", "llm"]
lang: en
---

NeedleForGodot is a GDExtension for Godot 4 that wraps [Cactus Needle 2](https://huggingface.co/Cactus-Compute/needle2), a 45M-parameter agentic model that fits in about 14 MB. The goal was simple: let a game decide *which tool to call* from a phrase like "the weather in London", locally, without a server.

## What the extension exposes

The GDScript side is deliberately small:

- `set_tools(json)` — tools in the OpenAI function-calling format.
- `load_model(path)` — loads the `.cact` model and emits `loaded` or `failed`.
- `complete(text)` — synchronous query returning a Dictionary.
- `reset()` — clears conversation state and the KV cache.

Underneath, a C++ class binds those methods with ClassDB and holds the engine state. The model returns JSON with the chosen function, arguments, confidence and timing metrics. Tool calling is the interesting part because the model generates short, structured outputs — so the design decisions revolve around validation and latency, not around prose.

## Three things I learned

**1. Tools are part of the prompt budget.** Shorter tool descriptions speed up prefill. With a KV window of 16 instead of 256, a query with five tools dropped from roughly 200–330 ms to around 170 ms on my laptop. Lowering the window helps because the generated answer is short.

**2. Sync is fine for a first API.** `complete()` blocks, and that is honest for a prototype: it is easy to reason about and easy to wrap later in an async `query()` that emits `completed` on the main thread.

**3. Packaging is where most of the friction lives.** A GDExtension needs the shared library, the model file and a `.gdextension` manifest in the right folder structure. The README ended up documenting that tree almost line by line because "it compiles" and "a user can install it" are different milestones.

The demo I like most is a tiny smart-home scene: you type a sentence, the model returns a tool call, and the scene reacts. It is not magic — it is a small model doing one structured job well.

*Source: [NeedleForGodot on GitHub](https://github.com/CebGIN/NeedleForGodot).*
