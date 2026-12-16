# SALTWICK — Hand-Painted Gouache Harbour, The Harbour Drowns Upward

[![make.fun · best-spot-the-difference-game-20261216-0400](https://make.fun/badge/best-spot-the-difference-game-20261216-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261216-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/Arkaeppz/saltwick-tideglass/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261216-0400)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/Arkaeppz/saltwick-tideglass/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261216-0400)

A spot-the-difference game where finding is flooding: **1 FOUND = TIDE +1 STEP**.
Every difference you take raises the harbour tide; low rows drown first, so the
order you take differences in is the game. Save the low ones before they go
under, or chase the combo up high and let the crab pots drown.

- 72 harbours × 22 differences = **1,584 differences**, 18 kinds of change (colour, missing, stripe, flipped, shrunk, swapped, extra dot, twin, tilted, faded, grown, cracked, glowing, shifted, open, shadowed, ringed, patched)
- Eight hand-painted gouache harbour plates — dusk, dawn market, night rain, storm, festival evening, snowy morning, sunset mudflat, fog dawn (local assets, runs offline); 72 harbours rotate the plates, 9 crop/zoom/hue variants each walking the quay, boss harbourmaster every 9th harbour (stamp +1000), with 22 difference objects per panel resting on real surfaces — roof ridges, window sills, awnings, quay rows, the water; gold numbered markers, counter of still-dry finds
- Dilemma: take the buoy +90 now (loser: 3 crab pots drown −150) or wait for combo +140 each
- **Name the tide-thief:** 9 differences per harbour carry clues pointing at
  one of four harbourmasters (Mabel, Tobias, Juniper, Oskar). Stamp the right
  one for +500; a wrong stamp costs −200
- **Bank or push:** a pot grows as you find — bank it safe, or push ×3 and
  raise the tide another step
- Reading tools: ×1.9 twin lens on both panels, blink comparator, UV clue beam with glowing handprint
- **Campaign:** map of all 72 harbours [M] with locks, boss nodes, cleared grades and scores; clearing unlocks the next; progress, best grades and achievements save in localStorage
- **Daily harbour** [D]: one seeded harbour per day, its own achievement
- **Clue journal** [J]: per-harbourmaster clue tally and every clue found, before you stamp
- **Hint ladder:** three rungs, −40 ringed area → −90 quarter + kind of change → −160 exact ring, surface and kind
- **Modes with real rules:** STORY normal; TIMED 180s with the tide rising on its own every 45s; ZEN no wrong-tap penalty, no combo decay
- Wrong tap −60 and combo halves; combo also decays if you stall 10s between finds
- **End-of-harbour grade:** accuracy, time, score and S/A/B grade, saved per harbour
- 8 achievements (first clear, sharp eye, tide-thief caught, banker, daily, ten harbours, zen master, swift lantern)
- Static files under `game/`, no network. Open `game/index.html` in Chrome.
