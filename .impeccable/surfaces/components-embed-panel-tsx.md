---
version: 1
slug: "components-embed-panel-tsx"
primary_target: "components/embed-panel.tsx"
related_targets: ["components/companion/session-companion.tsx","components/search/desktop-layout.tsx","components/embed-timeline.tsx"]
---

# Session companion

Operate extension of the existing search/player workspace. Browse surrounding matchups without losing left search or restarting video. Follow the user's reattached wireframe (1000013144.png), with the confirmed day-based run and score rules in PRODUCT.md.

## Direction contract

THESIS: Collapsible session stats lead into run rows with square matchup buttons; the selected player box sits immediately below its run, aligned with the squares. Selection stays pinned while playback moves.

OWN-WORLD: Inherit incumbent cream/charcoal surfaces, orange selected states, compact typography, existing borders, buttons and platform marks. No system redesign.

STORY: Read collapsible win/loss, rank and opponent-hero stats, then scan square matchups inside runs labelled with the streamer's hero. Squares show day, rank emblem, ghost hero and opponent name. A selection seeks its matchup time and opens the compact name/rank and run/day/time player box beneath that run. No confidence display or Sessions toggle.

FIRST VIEWPORT: Persistent video above streamer/session identity, collapsible stats, and run rows. At wider container sizes a narrow run-label column sits beside wrapping squares; the selected player box aligns with the squares. Narrow containers stack labels above squares. Standard shadcn mobile Search Results/Details tabs preserve the mounted player while their contents scroll within the available viewport.

FORM: User-pinned wireframe as a loose guide, corrected to square matchups grouped by run rather than a vertical fight list. Signature interaction: a square seeks its observed matchup timestamp and reveals its player box without replacing the mounted video. Run endings and durations are not prerequisites. seed: none (user-pinned extension).

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance

No new visual world or shipping raster is planned. Existing system documentation is preserved; parent owns the independent final finish review and hosted acceptance. No unresolved product choices remain for this slice.

