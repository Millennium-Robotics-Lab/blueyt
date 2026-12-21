# BlueYT film

The 30-second local preview uses signed-out Chrome captures and four menu crops supplied by the user. The MP4 is 1920 × 1080 at 30 fps. The edit uses the captured pixels for YouTube controls and the browser-rendered heart animation.

## Render and edit

Use Node.js 22 and Chrome. From this folder run `npm ci`, then `npm run render -- --overwrite`. Set the Chrome executable path in package.json if needed. To preview the edit, run `npx remotion studio index.jsx`. The included captures let you render without contacting YouTube.

| Frames | Picture |
| --- | --- |
| 0–74 | Track the BlueYT query in the signed-out masthead. No search is submitted. |
| 75–107 | Reveal the player in light mode. |
| 108–432 | Show navigation, account, service and settings icons in light mode. |
| 433–641 | Follow the watch page from the channel to the action row. |
| 642–672 | Play the light-mode Like transition at its original speed. |
| 673–688 | Pull back to the player. |
| 689–718 | Wipe to dark mode once. |
| 719–811 | Hold on the dark watch page with the heart still selected. |
| 812–899 | End on the navy theme credit. |

Edit the icon sequence in Icons.jsx. The four crops in public/shots are guide.png, menu.png, more.png and settings.png. They exclude the account header, location, subscriptions list and recommendations. The full reference screenshot is excluded from this project.

Edit the camera, pointer, cuts and titles in index.jsx. Coast.jsx draws the original player footage. prepare.mjs refreshes project assets if the parent theme is present. layout.json stores the watch-page measurements.

## Music

KARUT’s **Connected Sky** (Blue Archive OST 011) plays from 00:00 to 00:30 at its original speed. The opening is quieter under the icon crops. The stronger rhythm enters at 14.44 seconds as the watch page returns. The heart peaks at frame 650. The dark-mode wipe crosses the center at frame 704. The last title starts at frame 812.

The source is `tracks/011-connected-sky/original.ogg` in the BA library. Its SHA256 is `c73402707160ddd0572752f33019acb6a5dab6581fe1ad55ad14de774828710b`. Gain is −2 dB. The 12 ms entrance protects the first transient. A 1.13-second fade begins at 28.87 seconds. The selection is for local review and awaits listening approval.

The archive includes the stereo edit in public/score.wav. Rendering preserves it. To regenerate the edit with FFmpeg, run `node music.mjs`. To specify another location, run `node music.mjs /path/to/original.ogg`.

## Capture provenance

To refresh captures inside the BlueYT repository, install the parent project's Playwright dependency and rebuild the theme. From promo run `node home.mjs` and `node capture.mjs`. Review the resulting PNGs before rendering. The live site's layout can change.

The scripts use new Chrome contexts. They load YouTube, then go offline before changing any local state. theme.mjs resolves the built UserCSS settings and omits the game icon rules. The original action masks remain. Other controls such as Share and Save retain YouTube's native artwork.

The edit pairs the home masthead with the watch-page crop. The watch capture replaces the public video's title, owner, avatar and description. It hides the player contents and recommendations. The footage, pointer, search motion and mode wipe are editorial layers. The Like state changes locally via aria-pressed. Chrome renders both pseudo-elements at 1/30-second intervals. No account action occurs.

The new desktop CSS resolves a conflict between the YouTube divider and the sparkles. It also prevents clipping by the action menu. See animations/like.css and tests/like-animation.cjs in the parent project.

## Credits and scope

Exo 2 uses the SIL Open Font License in public/LICENSE. The project supplies the procedural facets and action masks. The menu crops show Blueicons game artwork in the supplied screenshot. Distribution rights remain unresolved. Keep this version local. The soundtrack uses the Blue Archive recording credited above. Music distribution permission has not been established. The masthead uses the adapted user-supplied YouTube wordmark. The menu crops omit the paid subscription shortcut. This unofficial preview makes no release or endorsement claim. See the parent project's ASSET-RIGHTS.md and LICENSE-STATUS.md before distribution.
