# Asset credits and scope

Version 1.0.0 uses **layered procedural vector surfaces** (no photo wallpaper background) so YouTube's dense video grid remains crisp and legible, paired with embedded Blueicons UI glyphs and optional official Blue Archive UI SFX from the local asset mirror.

| Material | Source & package scope |
| --- | --- |
| Navigation, masthead & watch icons (`assets/control-icons/*.webp`) | Blue Archive UI glyphs from the [Blueicons catalog](https://millennium-robotics-lab.github.io/blueicons/) (`/home/krisspy/Projects/BA/libs/blueicons`). Embedded in `blue-archive-youtube.user.css`. |
| Masthead wordmark | `assets/wordmark.png` adapts the user-supplied YouTube symbolon artwork. The Korean subtitle and white background were removed. Redistribution rights are unconfirmed. |
| Action icons | Original SVG masks in `scripts/action-icons.mjs` cover navigation, menus, reactions, thumbnail overlays, Shorts, playlist controls and channel metadata. |
| Exo 2 | Fontsource variable fonts from the Exo 2 Project Authors. The stylesheet embeds the SIL Open Font License from `assets/fonts/LICENSE`. |
| UI sound effects (`assets/sfx/*.mp3`) | Transcoded from official Blue Archive client WAVs in `/home/krisspy/Resources/ba-mirror/jp/android/extracted/bundles/Assets/AudioClip/`: `UI_Button_Touch.wav`, `UI_Button_Back.wav`, `SFX_Emoticon_Motion_Heart.wav`, `UI_Complete_Check.wav`, `SE_MomoTalk_01.wav`. Embedded in the optional `blueyt-sfx.user.js`. |
| Design references | Blue Archive Formation, Lesson, Shop, Lobby, and MomoTalk screen captures and notes in `/home/krisspy/obsidian/bluenotes/`. Used as visual reference only; not embedded. |
| Shittim crystal facets, heart burst, dossier save, and comment plane (`assets/*.svg`, `animations/*.css`) | Procedural SVG/CSS authored in this project. |

## Icon mapping

- **Home**: `common-home-blue.webp`
- **Shorts**: `common-play-circle.webp` (alpha mask)
- **Subscriptions**: `common-profile-flag.webp`
- **You / Library / Google Account**: `common-id-book.webp`
- **Switch account**: `common-profile-cards-pink.webp`
- **Family Center**: `card-game-party-blue.webp`
- **Sign out**: `common-door-return.webp`
- **History**: `common-icon-cardshop-history.webp` (alpha mask)
- **Playlists**: `common-list-tablet.webp`
- **Your videos / YouTube Studio**: `common-book-seal.webp`
- **Purchases and memberships**: `common-sparkle-coin.webp`
- **Your data in YouTube**: `common-shield-blue.webp`
- **Appearance**: `combat-sun-glow.webp`
- **Display language**: `common-face-speak.webp`
- **Restricted Mode**: `common-profile-settings.webp`
- **Location**: `card-game-map-pin.webp` (alpha mask)
- **Keyboard shortcuts** uses the keyboard mask in `scripts/action-icons.mjs`.
- **Watch later**: `combat-time-icon.webp`
- **Liked videos**: `common-heart-pink.webp`
- **Downloads / Download**: `common-folder-download.webp`
- **Your clips**: `common-starting-skill.webp` (alpha mask)
- **Trending**: `common-trend-up.webp` (alpha mask)
- **Shopping**: `common-shopping-bag.webp`
- **Music / YouTube Music**: `common-music.webp` (alpha mask)
- **Movies / Storefront**: `common-video.webp` (filmstrip + play alpha mask)
- **Live**: `battle-pass-live.webp`
- **Gaming**: `common-gamepad.webp` (alpha mask)
- **News**: `common-megaphone-blue.webp`
- **Sports**: `common-trophy-pixel.webp` (alpha mask)
- **Courses / Learning**: `common-open-book.webp` (alpha mask)
- **Podcasts / Voice search**: `common-school-icon-voice-mail.webp` (alpha mask)
- **YouTube Premium**: `common-crystal.webp`
- **YouTube Kids**: `common-student-halo.webp` (alpha mask)
- **YouTube Labs**: `common-icon-bulb.webp` (alpha mask)
- **Show more / Show less**: `card-game-chevron-down.webp`, `common-chevron-up.webp` (alpha mask)
- **Settings**: `common-gear-silver.webp`
- **Report history**: `common-flag.webp` (alpha mask)
- **Help**: `common-help-square.webp` (alpha mask)
- **Send feedback**: `common-speech-rounded.webp` (alpha mask)
- **Search / Filters / Sort**: `common-search.webp`, `common-filter.webp`, `common-icon-order.webp` (alpha mask)
- **Create**: `combat-video-camera.webp` (alpha mask)
- **Notifications**: `conquest-alert-blue.webp`
- **Share**: `common-share-curved.webp` (alpha mask)
- **Save**: `sns-bookmark.webp`

Unofficial fan theme. Not affiliated with or endorsed by NEXON Games, Yostar, or YouTube/Google.
Bundled game artwork and audio remain the property of their respective rights holders (`https://bluearchive.nexon.com/`).
