---
title: "Por qué construí un motor de UI en consola en C++17"
description: "La versión corta de cómo GuayabaTUIEngine pasó de ser una app de consola de estudiante a un pequeño motor con árbol de escenas usado por tres herramientas."
date: 2026-12-10
tags: ["cpp", "motor", "tui", "proceso"]
lang: es
---

Casi todos mis proyectos empiezan con una molestia pequeña. Con GuayabaTUIEngine fue esta: me gustaba hacer herramientas que viven en la terminal, pero cada nueva terminaba siendo una copia del mismo bucle de entrada, el mismo código para dibujar cajas y los mismos bugs de foco.

Así que dejé de copiar y empecé a extraer.

## La primera decisión: un árbol de escenas, no un framework

Quería que el motor se sintiera más cerca de un motor de juego diminuto que de un toolkit de widgets. La pieza central es un árbol de nodos: un nodo raíz es dueño de sus hijos, y `NodeRef` apunta a ellos sin ciclos de referencias contadas. Los controles, etiquetas, campos y listas son nodos construidos sobre las mismas primitivas.

La propiedad es una sola regla: un nodo pertenece a quien lo creó hasta que lo entrega, y al árbol desde ese momento. Esa frase quedó en el README porque resuelve casi todas las dudas de vida útil que aparecieron después.

## Lo que agregué solo cuando una herramienta real lo necesitó

Las características no llegaron en el orden de un documento de diseño. Llegaron así:

1. **Foco y entrada** — hicieron falta en cuanto aparecieron los botones.
2. **Temas y colores** — cuando quise que la misma escena se leyera bien en terminales oscuras.
3. **Pestañas y overlays** — los pidió GuayabaArduinoTUI, con sus cuatro pestañas y confirmaciones modales.
4. **Jobs que no congelan la interfaz** — la UI no debe congelarse mientras corre un compilador.

Esa última cambió cómo pensaba el motor. El bucle de UI es solo un bucle; el trabajo en segundo plano pertenece a la aplicación, y la aplicación reporta mediante señales. Tener claro ese límite achicó las dos partes.

## Qué haría distinto

Escribiría la guía de UI antes. La mayoría de las partes confusas no estaban en el código: estaban en mi cabeza. Escribir `docs/GUIA_UI.md` me obligó a nombrar las cosas de forma consistente, y esos nombres después hicieron más fácil cambiar el código.

El motor sigue sin estar «terminado», y me parece bien. Tres herramientas lo usan hoy: un monitor de procesos, un laboratorio de memoria/concurrencia y un espacio de trabajo para Arduino. Una herramienta sirve cuando lo siguiente que construyes encima tarda menos que lo anterior.

*Fuente: [GuayabaTUIEngine en GitHub](https://github.com/CebGIN/GuayabaTUIEngine).*
