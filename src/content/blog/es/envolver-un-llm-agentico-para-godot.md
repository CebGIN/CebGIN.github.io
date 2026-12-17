---
title: "Envolver un LLM agéntico de 45M de parámetros como GDExtension de Godot"
description: "Notas de cómo construí NeedleForGodot: por qué el wrapper es pequeño, cómo se ve la API en GDScript y por qué el tool calling es la parte interesante."
date: 2026-12-08
tags: ["godot", "gdextension", "cpp", "llm"]
lang: es
---

NeedleForGodot es una GDExtension para Godot 4 que envuelve a [Cactus Needle 2](https://huggingface.co/Cactus-Compute/needle2), un modelo agéntico de 45M de parámetros que ocupa unos 14 MB. La meta era simple: dejar que un juego decida *qué herramienta llamar* a partir de una frase como «el clima en Londres», en local, sin servidor.

## Lo que expone la extensión

El lado de GDScript es deliberadamente pequeño:

- `set_tools(json)` — herramientas en el formato de function calling de OpenAI.
- `load_model(path)` — carga el modelo `.cact` y emite `loaded` o `failed`.
- `complete(text)` — consulta síncrona que devuelve un Dictionary.
- `reset()` — limpia el estado de la conversación y la caché KV.

Debajo, una clase de C++ ata esos métodos con ClassDB y guarda el estado del motor. El modelo devuelve JSON con la función elegida, argumentos, confianza y métricas de tiempo. El tool calling es lo interesante porque el modelo genera salidas cortas y estructuradas: las decisiones de diseño giran alrededor de validación y latencia, no de prosa.

## Tres cosas que aprendí

**1. Las herramientas son parte del presupuesto del prompt.** Descripciones más cortas aceleran el prefill. Con una ventana KV de 16 en vez de 256, una consulta con cinco herramientas bajó de unos 200–330 ms a unos 170 ms en mi laptop. Achicar la ventana ayuda porque la respuesta generada es corta.

**2. El sync está bien para una primera API.** `complete()` bloquea, y eso es honesto para un prototipo: es fácil de razonar y de envolver después en un `query()` asíncrono que emita `completed` en el hilo principal.

**3. El empaquetado es donde está la mayor fricción.** Una GDExtension necesita la biblioteca compartida, el archivo del modelo y un manifiesto `.gdextension` en la estructura correcta. El README terminó documentando ese árbol casi línea por línea porque «compila» y «un usuario puede instalarlo» son hitos distintos.

La demo que más me gusta es una escena de casa inteligente: escribes una frase, el modelo devuelve una llamada a herramienta y la escena reacciona. No es magia: es un modelo pequeño haciendo bien un trabajo estructurado.

*Fuente: [NeedleForGodot en GitHub](https://github.com/CebGIN/NeedleForGodot).*
