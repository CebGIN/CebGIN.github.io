# Media shot list

The portfolio ships with generated, per-project SVG plates (engine / terminal / blueprint style in the navy + cyan/blue palette), so it already looks good without real captures. Real media will make it stronger. Save everything under `public/media/` with the names below (mp4/webm for clips, png/jpg for stills). Keep clips 20–45 s, 1440×900 or 1280×720, under ~8 MB if possible; `ffmpeg` is installed.

## How to wire media into project cards

In `src/data/site.ts`, each project (in both the `en` and `es` arrays) accepts optional media fields:

```ts
video: '/media/resonancia.mp4',          // optional: renders <video controls playsinline preload="metadata" poster=...>
poster: '/media/resonancia-poster.jpg',  // optional poster image for the video
image: '/media/resonancia.png',          // optional still, used when there is no video
```

- `src/components/ProjectCard.astro` picks: `video` → `<video>` with `poster`; else `image` → `<img>`; else the generated `ProjectCover` (current fallback).
- Only add fields whose files actually exist in `public/media/`; otherwise leave them unset.
- Keep the cover art as fallback for projects with no captures yet.

## Shot list

| Project | File(s) to add | What to record / capture |
|---|---|---|
| Resonancia | `resonancia.mp4` + `resonancia-poster.jpg` | 30–45 s: onírico forest → focus/puzzle → combat with saber/blaster → station puzzle → win screen. Check with Rebecca before publishing. |
| Iniciativa Pupitre | `pupitre.mp4` + `pupitre-poster.jpg` | 20–30 s: first-person movement, elastic rope “web shooters”, kicking objects and camera feel — the long-running personal project. |
| 31Games | `31games.mp4` + `31games-poster.jpg` | Fast 30–45 s montage of the best daily-game reels (platformer, racer, 3D FPS prototypes, rope, voley). |
| NeedleForGodot | `needle.mp4` or `needle.gif` | Type a sentence in the smart-home demo, show the returned tool call and the scene reacting. |
| GuayabaTUIEngine | `guayaba.png` / `guayaba.mp4` | A clean terminal screenshot of a rich scene (tabs + overlay) or a short recording navigating with mouse/keyboard. |
| GuayabaArduinoTUI | `arduino-tui.png` | The four-tab UI with a sketch selected and monitor output visible. |
| PlanYourColors | `planyourcolors.png` | Palette + pixel canvas + picker in one shot. `docs/screenshot.png` in the repo is a start. |
| ESP2Godot | `esp2godot.png` or `esp2godot.mp4` | Godot client showing ping/latency and a message; ESP32 on the desk optional. |
| EDD_Proyecto | `edd.png` | Console UI of the mafia succession tree, after migration to current Guayaba. |
| LazyCat.cpp | `lazycat.png` | CLI listing/chatting with a model in terminal. |
| Web-I-game | `webigame.png` | Gameplay frame of Arena del Guardián. |

**Before publishing any capture:** hide emails, tokens, browser tabs, session names, URU portal data, client names or personal chats.

## Blog media

Place images/clips in `public/media/` and reference them from Markdown (`![alt](/media/my-image.png)`) or with an inline `<video>` block. The social preview image is `public/og.png` (1200×630) and the site icon is `public/favicon.svg`; keep both in the navy + cyan/blue palette if you replace them.
