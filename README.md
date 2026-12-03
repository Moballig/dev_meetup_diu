# CoinTap™ Pro — The Tutorial That Never Ends

> **Theme:** The Reverse Hackathon  
> **Pitch:** *Onboarding as the Product™* — a 20-second coin-tapping arcade game engineered to obstruct you at every click with deliberate, consistent anti-UX mechanics.

## Overview

The core task is simple and engaging: tap Gold (`$1`), Ruby (`+5`), and Diamond (`+10`) coins for `20.0` seconds while building up to a `x4` Fever combo streak. However, completing those 20 seconds requires surviving intentional layers of friction:

| Mechanic | Trigger / Timing | Behavior |
| :--- | :--- | :--- |
| **Productivity Gate** | On clicking Start / Play Again | 3 prompts (`START_GATES`) urge stretching, messaging, or reading instead of playing. |
| **Fly-Away Start Button** | After 3rd productivity prompt | `#finalStartBtn` flees the cursor for `5.0s` before slowing (`0.14x`) to become clickable. |
| **15 Tutorial Steps** | Every `1.25s` of active play | Pauses game clock and anchors tooltips directly over the active coin. |
| **Jumbo Popups** | Steps `4`, `8`, `11`, `14` | Expands tooltip to `.tutorial-tooltip.jumbo` (`min(90%, 640px)` × `350px`). |
| **Fake "Move Tip"** | Clicking `Move Tip` button | Moves tooltip and secretly moves the coin right underneath it again. |
| **Mutating Skip Button** | Hover / focus / click `#skipBtn` | Relabels on hover, shrinks (`0.88`), requires `#skipConfirmBox`, and dismisses only 1 step. |
| **Backwards Progress** | Every tutorial step (`1 → 15`) | Dots un-fill right to left (`15 → 1`) while percentage shrinks from `93%` to `0%`. |
| **Sponsored Ad Modals** | Active play `4.2s`, `10.5s`, `16.0s` | Large ad popup (`AD_THRESHOLDS`); `✕` needs 2 clicks to close. |
| **Rotating Sidebar Ad** | Every `3.2s` on right column | Tall maximalist ad (`SIDEBAR_ADS`); clicking `✕` swaps to another ad instead of closing. |
| **Wrong-Click Tabs** | Missing coin or clicking promo | Opens `2–3` safe local tabs (`?promo=`) + switches into `#fakeTabsBar` distraction view. |
| **Side Quests** | Active play `2.0s`, `7.8s`, `13.5s` | Mini challenges (`+10` to `+20` coins) competing for attention during the sprint. |
| **Simulated Permissions** | Random every `2.8s–4.8s` | Fake Location, Camera, Mic, and Cookie (double-reject) prompts; zero real data accessed. |

## Deliberately Violated UX Principles (All 10 Nielsen Heuristics)

| # | Nielsen Heuristic | Standard Good UX | Deliberate Violation in CoinTap™ Pro | Code Reference |
| :--- | :--- | :--- | :--- | :--- |
| **1** | **Visibility of system status** | Show clear, forward progress toward completion. | Progress dots deplete backwards (`15 → 1`) while completion shrinks from `93%` toward `0%`. | `renderBackwardsDots` |
| **2** | **Match between the system and the real world** | Use familiar, honest labels and controls. | `Skip` advances only 1 step, `Quick Start` launches the 15-step guide, `Move Tip` moves the coin under itself, and sidebar `✕` spawns a new ad. | `applySkipHoverTrick`, `rotateSidebarAd`, `el.moveTipBtn` |
| **3** | **User control and freedom** | Provide a clean, one-click emergency exit. | `#skipBtn` mutates label on hover, requires `#skipConfirmBox`, and stays in onboarding; ad `✕` takes 2 clicks; wrong-click tabs steal focus. | `dismissCurrentTooltip`, `el.adCloseBtn`, `switchToTab` |
| **4** | **Consistency and standards** | Keep button placement and visual hierarchy consistent. | Steps `5, 8, 9, 11, 12, 14` invert button order (`row-reverse`) or swap primary/secondary styling (`swapButtons`) mid-run. | `TUTORIAL_STEPS`, `openTutorialStep` |
| **5** | **Error prevention** | Prevent slips and forgive near-misses gracefully. | The coin actively dodges on first hover (`coinDodgedThisSpawn`) and any off-target click triggers `2–3` penalty tabs. | `el.coinBtn` `mouseenter`, `triggerWrongClickTabs` |
| **6** | **Recognition rather than recall** | Keep target values and locations visible in context. | Tooltips cover the coin's coordinates, and from Step `10` onward `#coinBtn` hides `$1`/`♦5`/`💎10` labels behind `?`. | `positionTooltipOverCoin`, `updateCoinAppearance` |
| **7** | **Flexibility and efficiency of use** | Let users finish simple tasks quickly without blockers. | Gated by 3 productivity prompts + a 5s fly-away Start button, interrupted 15 times (`1.25s` apart), with `220ms` fake saves. | `START_GATES`, `tickFlyStart`, `STEP_THRESHOLDS` |
| **8** | **Aesthetic and minimalist design** | Surface only essential elements cleanly. | Maximalist multi-neon UI overloaded with jumbo popups (`.jumbo`), rotating right-hand ads, side quests, and permission alerts. | `styles.css`, `#adSidebar`, `#permPopup`, `#questCard` |
| **9** | **Help users recognize, diagnose, and recover from errors** | Explain errors in plain human language with clear fixes. | Wrong clicks throw cryptic `ERR_0x7G_418` / `ERR_TAP_99` notices inside distraction tabs instead of helpful guidance. | `DISTRACTION_TABS`, `triggerWrongClickTabs` |
| **10** | **Help and documentation** | Offer optional, non-intrusive, contextual help. | Help is mandatory (`15` steps), unskippable, and physically obscures the exact coin it instructs you to tap. | `TUTORIAL_STEPS`, `openTutorialStep` |

## Project Structure

| File | Purpose |
| :--- | :--- |
| `index.html` | Semantic markup for the 3-column layout (left rules, center HUD/arena/tabs, right rotating ad sidebar). |
| `styles.css` | Zero-dependency maximalist styling, animations, responsive breakpoints, and modal/tab overlays. |
| `app.js` | `requestAnimationFrame` loops, state machine (`idle`, `playing`, `paused_tutorial`, `paused_ad`, `paused_tab`, `ended`), and all anti-UX systems. |
| `README.md` | Project documentation, setup steps, and Reverse Hackathon evidence. |

## Setup & How to Run

No build tools, package managers, environment variables, or API keys are required.

| Method | Command / Action | Notes |
| :--- | :--- | :--- |
| **Direct Open** | Open `index.html` in any browser | Works offline with zero dependencies. |
| **Local Server** *(Recommended)* | `python3 -m http.server 8000` then open `http://localhost:8000` | Cleanest handling for `?promo=` tab URLs. |

## Safety & Privacy Notes

| Area | Guarantee |
| :--- | :--- |
| **Permissions** | Location, Camera, Microphone, and Cookie prompts (`PERMISSION_PROMPTS`) are purely simulated DOM cards—`navigator.geolocation` and `getUserMedia` are never called. |
| **New Tabs** | Wrong-click tabs open harmless same-origin `?promo=` URLs alongside in-app `#fakeTabsBar` tabs. |
| **Financial / Persistence** | All coins, boosts, and ads are fictional; nothing is charged or persisted externally. |

## Acknowledgments

- Built with vanilla HTML5, CSS3, and JavaScript (no third-party libraries or external image/font dependencies).
- AI coding assistance was used during development to iterate on layout, styling, and automated Node DOM verification tests.
