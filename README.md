# Blue Archive · Schale for YouTube (`blueyt`)

Version 1.0.7. An unofficial Stylus UserCSS theme for `youtube.com`, built following the architecture of BlueX and designed around Blue Archive's SCHALE / Shittim Chest visual language.

Instead of a photo wallpaper (which fragments behind YouTube's dense video grids) or flat pure white/black, `blueyt` uses **layered Kivotos atmospheric gradients and procedural Shittim crystal facets** with frosted glass chrome, Blueicons navigation glyphs, academy accent presets, MomoTalk live chat styling, CSS action effects, and an optional Blue Archive UI SFX companion userscript.

Browse page titles use Exo 2 ExtraBold Italic. Section headings and filter buttons use upright Exo 2. The theme embeds the variable font and its SIL Open Font License. Unsupported scripts use system fonts.

The desktop masthead uses the custom YouTube wordmark in both account variants. The style hides the region badge and the Premium sidebar shortcut.

Photo, thumbnail, avatar, and video player content are never filtered or inverted.
The theme hides YouTube's ambient backdrop on watch pages and Shorts so it cannot cover the selected theme canvas.
The theme skips YouTube Studio, embedded players, and chat frames with an `embed_domain` parameter.

## Install

### 1. Install the CSS theme (Stylus)

Install [Stylus](https://github.com/openstyles/stylus) in Chrome/Chromium.
Use the built **`blue-archive-youtube.user.css`**, not `theme.source.css`.

1. Open [blue-archive-youtube.user.css](https://raw.githubusercontent.com/Millennium-Robotics-Lab/blueyt/main/blue-archive-youtube.user.css) in Stylus (or drag the downloaded file onto Stylus's Manage page).
2. Review the name, version, and YouTube domain scope (`youtube.com`, `www.youtube.com`, `m.youtube.com`).
3. Click **Install style**.
4. Open **Stylus → Manage → Blue Archive · Schale for YouTube → Configure** to customize appearance, surface texture, academy accent, progress bar, and live chat style.

### 2. Optional: Install Blue Archive UI SFX userscript

Install Tampermonkey or Violentmonkey and install [blueyt-sfx.user.js](https://raw.githubusercontent.com/Millennium-Robotics-Lab/blueyt/main/blueyt-sfx.user.js). It includes official Blue Archive UI clips.

- Navigation / chip / tab clicks: `UI_Button_Touch`
- Like button press: `SFX_Emoticon_Motion_Heart`
- Subscribe / Save confirm: `UI_Complete_Check`
- Comment / Live Chat submit: `SE_MomoTalk_01`
- Back / Close / Unlike: `UI_Button_Back`
- Never intercepts clicks inside `#movie_player` / `.html5-video-player`. Toggle mute via the userscript manager menu command.

## Configure (Stylus)

| Control | Options |
| --- | --- |
| **Appearance** | Light (default), Dark (Kivotos Navy), or Follow system (`light dark`, live OS switching) |
| **Surface texture (no wallpaper)** | Shittim crystal facets (default), SCHALE tactical grid, Kivotos dot matrix, or Luminous sky wash |
| **Surface texture intensity** | `0` – `1` (default `0.9`) |
| **Academy accent preset** | SCHALE Cyan / Custom pickers (default), Millennium Indigo, Abydos Teal, Gehenna Crimson, Trinity Gold, Hyakkiyako Sakura, Shanhaijing Jade, Red Winter Berry, Arius Slate |
| **Action animations** | Follow system (default, respects `prefers-reduced-motion`) or Always animate |
| **Video progress bar** | Blue Archive cyan (default), Match academy accent, or Keep YouTube red |
| **Live chat style** | MomoTalk Pink (default) or SCHALE Cyan |
| **Light/Dark accent, panel, and text colors** | Custom color pickers active when Academy preset is set to SCHALE Cyan / Custom pickers |
| **Comment & description text size** | `13px` – `20px` (default `14px`) |
| **Shorts shelves** | Show (default) or Hide |

## Build, test, and package

```sh
npm install
npm run build         # Builds blue-archive-youtube.user.css, blueyt-sfx.user.js, specimen.html, like-animation.html
npm test              # Runs Playwright browser verification suite
npm run release       # Prepares deterministic local release package + SHA256SUMS + tarball
npm run test:release  # Verifies release archive contents and checksums
```

Set `CHROME_PATH=/usr/bin/google-chrome` to run tests with a local Chrome installation.

The canvas gradient uses a separate fixed layer to avoid repainting the root background on each scroll frame.
The scroll regression test records Chromium paint events over a watch-page fixture in both appearance modes and all four textures.
This fixture does not measure frame rates on a live YouTube page.

## Credits & scope

See [ASSET-RIGHTS.md](ASSET-RIGHTS.md) and [LICENSE-STATUS.md](LICENSE-STATUS.md).
Blue Archive artwork and UI audio belong to NEXON Games Co., Ltd. and their respective rights holders.
