# Media shot list

The portfolio is ready to look good without media (stylized covers), but real captures will make it much stronger. Save everything under `public/media/` with the names below (mp4/webm for clips, png/jpg for stills). Keep clips 20–45 s, 1440×900 or 1280×720, under ~8 MB if possible; `ffmpeg` is installed.

| Project | File | What to record / capture |
|---|---|---|
| Resonancia | `resonancia.mp4` + `resonancia-poster.jpg` | 30–45 s: onírico forest → focus/puzzle → combat with saber/blaster → station puzzle → win screen. Check with Rebecca before publishing. |
| Iniciativa Pupitre | `pupitre.mp4` + `pupitre-poster.jpg` | 20–30 s: first-person movement, elastic rope “web shooters”, kicking objects and camera feel — the long-running personal project. |
| 31Games | `31games.mp4` + `31games-poster.jpg` | Fast 30–45 s montage of the best daily-game reels (platformer, racer, 3D FPS prototypes, rope, voley). |
| NeedleForGodot | `needle.mp4` or `needle.gif` | Type a sentence in the smart-home demo, show the returned tool call and the scene reacting. |
| GuayabaTUIEngine | `guayaba.png`/`.mp4` | A clean terminal screenshot of a rich scene (tabs + overlay) or a short recording navigating with mouse/keyboard. |
| GuayabaArduinoTUI | `arduino-tui.png` | The four-tab UI with a sketch selected and monitor output visible. |
| PlanYourColors | `planyourcolors.png` | Palette + pixel canvas + picker in one shot. `docs/screenshot.png` in the repo is a start. |
| ESP2Godot | `esp2godot.png` or `.mp4` | Godot client showing ping/latency and a message; ESP32 on the desk optional. |
| EDD_Proyecto | `edd.png` | Console UI of the mafia succession tree, after migration to current Guayaba. |
| LazyCat.cpp | `lazycat.png` | CLI listing/chatting with a model in terminal. |
| Web-I-game | `webigame.png` | Gameplay frame of Arena del Guardián. |

**Before publishing any capture:** hide emails, tokens, browser tabs, session names, URU portal data, client names or personal chats.

Where to wire them in: `src/data/site.ts` (project cards — add a `media` field or `<video>` block in `src/components/Home.astro`) or in blog posts with Markdown/HTML. Ask for help if you want them embedded automatically.
