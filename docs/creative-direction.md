# PSI.AIFF — Creative Direction

## Thesis

**BELOW THE SURFACE.** The site is not a portfolio laid over a techno skin. It is a descent instrument: a subsurface frequency survey of one artist and one collective. Every section is a stratum. The visitor scrolls downward through depth readings, past documents, transmissions and field recordings, until the only remaining action is contact.

The signature device is the **Descent Spine**: a fixed vertical instrument on the left edge showing depth in metres, a live waveform, and the current stratum. It is the one thing people should remember. Everything else stays disciplined around it.

## Palette

| Token | Hex | Use |
|---|---|---|
| `--void` | `#090909` | Base, 80% of the page |
| `--basalt` | `#151515` | Raised surfaces, track rows, nav |
| `--concrete` | `#777777` | Secondary copy, rules, metadata |
| `--chalk` | `#E7E5DE` | Primary type, inverted collective band |
| `--acid` | `#D8575E` | Signal: active nav, spine, play state, one word per section |
| `--steel` | `#A2A2A2` | Tertiary labels |

No gradients between hues. No blue/purple neon. Red/teal in photography is documentary content, not UI. The collective section inverts to chalk — a printed flyer pasted over the concrete — then returns to black.

## Type

- **Display:** Archivo Black. All caps, `letter-spacing: -0.045em`, `transform: scaleX(.94)` on hero lines to make it feel pressed into the page. Used at clamp sizes up to 17vw.
- **Body:** Space Grotesk Variable. Sentence case, 16–19px, generous leading.
- **Utility:** IBM Plex Mono. 10–12px, uppercase, `letter-spacing: .18em`. Used for depth readings, coordinates, statuses, captions.

Self-hosted via Fontsource. No Google Fonts request at runtime.

## Layout system

12-column grid with a 72px left rail reserved for the spine on desktop. Type is allowed to bleed past column edges. Rules are 1px at 8% chalk. Corners are square. Images are clipped by shutters or torn diagonal masks, never rounded.

```
┌────────────────────────────────────────────────────────────┐
│ Ψ PSI.AIFF    ARTIST MUSIC COLLECTIVE EVENTS ARCHIVE   AUDIO│
│                                                            │
│ DEPTH                                                      │
│ −0000 m  ░░░  [ 3D monolith / fog / acid seam / dust ]     │
│   │                                                        │
│   │        PSI.AIFF  (misregistered wordmark)              │
│   │        BEYOND THE FREQUENCY.                           │
│   │        Electronic music. Independent expression.      │
│   │        [ENTER THE UNDERGROUND]  [EXPLORE THE SOUND]   │
│   └──────  waveform ─╱╲─╱╲──                               │
├────────────────────────────────────────────────────────────┤
│ −0140 m   THE ARTIST BEHIND THE FREQUENCY                  │
│  [portrait bleed]      [verified bio]  [data ledger]       │
│                        [pull quote overprint]              │
├────────────────────────────────────────────────────────────┤
│ −0380 m   SOUND IS THE MESSAGE                             │
│  [transmission console: APOPHENIA]                         │
│  [ 01 APOPHENIA ......... 1:53:24  TECHNO  ▶ ]             │
│  [ 02 MOORISH TAMBOURS ... 1:21  COLLAB   ]                │
│  [ 03 KĀLA ............... 6:17  DEEP HOUSE]               │
│  [ 04 COVERED N MONEY .... 4:28  ELECTRONIC]               │
├────────────────────────────────────────────────────────────┤
│ −0620 m   ███ CHALK BAND — SUBSCHEMATIC COLLECTIVE ███     │
│  SUBSCHEMATIC (giant, acid overprint)                      │
│  manifesto quote · co-founder · first collaboration        │
├────────────────────────────────────────────────────────────┤
│ −0790 m   NO RULES. JUST FREQUENCIES.                      │
│  [ horizontal event archive — drag / scroll ]              │
│  29.10.26 VELASCO × SUBSCHEMATIC                           │
│  08.10.26 PSI.AIFF / L'ENVERS                              │
│  SEP 2026 PSI.AIFF B2B SANES                               │
├────────────────────────────────────────────────────────────┤
│ −0910 m   DOCUMENTS FROM THE UNDERGROUND                   │
│  [ asymmetric photo grid + 3 original archive plates ]     │
├────────────────────────────────────────────────────────────┤
│ −1200 m   CONNECT BELOW THE SURFACE                        │
│  [ validated message form → Instagram DM ]                 │
│  [ IG artist ] [ IG collective ] [ WhatsApp ] [ SoundCloud]│
└────────────────────────────────────────────────────────────┘
```

## Signature elements

1. **Descent Spine** — fixed rail, live depth integer derived from scroll progress, rotating section label, small canvas-free CSS waveform whose amplitude decays with depth.
2. **Misregistered wordmark** — the word PSI.AIFF printed three times: chalk base, acid ghost offset 2px, and a 12px horizontal slice displaced 6px. A scanline crosses it on load. Reads as a photocopied flyer, not a logo.
3. **Frequency scar** — an SVG polyline that cuts across section boundaries, sometimes through image edges. One per major transition.
4. **Archive plates** — three original SVG posters built from verified event data. Clearly labelled `SITE ARCHIVE PLATE` so they are never mistaken for the collective's official posters.

## Motion language

- Lenis smooth scroll, `lerp 0.09`, disabled for reduced motion.
- Boot: 1.8s calibrated loader → wordmark scan reveal → headline mask → canvas fades up. Skippable, reduced-motion aware.
- One orchestrated scroll moment per section, not a fade-up on every element:
  - Artist: image shutters open vertically while the quote overprints from the right.
  - Music: track rows stagger in with a scanning acid rule; the console's waveform draws once.
  - Collective: chalk band wipes upward like a pasted sheet; giant type slides at a different rate (parallax).
  - Events: pinned horizontal archive on desktop; native horizontal snap on touch.
  - Archive: images reveal through clip-path shutters; lightbox opens with a hard cut, not a fade.
- 3D: scroll drives camera descent and monolith rotation. Mouse drives ±1.2° parallax. No bouncing, no springy UI.

## 3D scene

One `three` canvas in the hero, dynamically imported.
- Tall concrete monolith, sharp edges, roughness 0.9.
- Suspended steel ring, slowly rotating.
- 90 instanced concrete fragments (24 on mobile).
- Fog `#090909`, one acid rim light, one cold fill.
- Dust particle field.
- No shadows, no postprocessing; CSS grain + vignette.
- DPR capped at 1.5 (1 on mobile). Paused offscreen. Static frame for reduced motion. CSS fallback if WebGL fails.

## Audio

Opt-in only. A Web Audio ambient drone (two detuned sines + filtered noise + slow LFO), generated in-browser, no file download. Toggle in nav shows `AUDIO OFF / ON` and an animated level meter. No autoplay. State remembered for the session only.

## Contact

No public email exists. The form validates name, email, intent and message, then:
1. copies a formatted enquiry to the clipboard,
2. opens `https://ig.me/m/psi.aiff` in a new tab,
3. tells the user plainly what happened.

This is honest, functional, and invents nothing. A `mailto:` fallback is offered only after the user supplies their own email; the site never claims an address for the artist.

## Anti-goals

- No generic “DJ available for bookings” template blocks.
- No fake release catalogue, fake Spotify, fake lineup, fake email.
- No purple neon, glassmorphism, rounded cards, gradient text, or floating blob backgrounds.
- No autoplaying sound.
- No animation that hides content from reduced-motion users.
- No infinite scroll; the page has a bottom, and the bottom is contact.
