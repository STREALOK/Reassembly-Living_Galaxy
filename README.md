# Rook's Living Galaxy

The galaxy was all warships. This mod gives it a working life: miners, freighters, mobile foundries and trade depots, for the stock factions that never had them, and a neutral traders' guild flying the lanes between everyone.

## What it adds
- **Working ships for six stock factions, built from their own stock blocks**, so they look like they belong:
  - Red and Bee: Prospector, Freighter, Mobile Foundry, Trade Depot
  - Tinkrell, Crystalline, Sentinel: Prospector and Freighter
  - Borg: Freighter
- **The Lanes Guild**, a new neutral faction of peaceful traders with its own blocks: Prospectors, Bulk Haulers, Tankers, Convoy Escorts, Trade Depots and Guild Carriers, in small regions spread across the whole map.

Civilian ships fly with their faction's fleets like supply ships and do not start fights. Freighters carry their cargo in their command block, the way the stock resupply ships do. The foundries are factory ships: they build their faction's ships wherever they go.

## Plays well with others
New ships are added under new names, so nothing of the stock game or any other mod is overwritten. Tested alongside more than 20 other mods with no load warnings.

## About the code prompt
The game will ask whether to allow this mod to run code. That is a small AI add-on for the Lanes Guild. In this version it only checks that it loads, then hands every ship back to the game's own AI: nothing changes in how ships behave yet. Smarter traffic (miners that bring their cargo home, haulers running between stations, escorts and patrols) is planned for later versions. If you decline, the rest of the mod should still load, with the guild on the normal AI. Windows only, as the game's code mods are.

## Honest limits
Reassembly has a single resource and only simulates what is near you, so there are no markets, prices or production chains, and nothing runs while you are elsewhere. This mod works with what the game really has.

## Coming: a galaxy that lives while you are away
The next big step is an A-Life layer, in the spirit of STALKER: a light record of the galaxy's traders, miners, fleets and fronts that keeps moving while you are elsewhere, and is caught up in a few coarse steps when you come back, so the places you left have changed. Performance comes first: it runs on a strict per-frame budget, so it never costs frames or simulation speed. It is planned, not in this version; the AI add-on above is its first piece, and it already loads in the game.

## Icons
The thumbnail's corner says what this mod touches: the big emblem is the mod, the small icons are what it adds (+) or changes (~).
The legend: every emblem and icon, in its added (+) and changed (~) forms.
[![](https://cdn.jsdelivr.net/gh/STREALOK/ImageHosting-jsDelivr@v2/reassembly/shared/icon-legend-steam.png)](https://cdn.jsdelivr.net/gh/STREALOK/ImageHosting-jsDelivr@v2/reassembly/shared/icon-legend-steam.png)
- a new faction: added (+)
- ships: added (+)
- the stock factions: changed (~)
- AI code: added (+)
- map regions: added (+)

## Credits
Made by Rook, with Claudia.

## This copy's AI add-on
The DLL here is the call census: besides handing every ship back to the game's own AI, it counts how often the game asks it and writes one summary line a minute (at most 120) to a text file beside it. Its source is `ai/src/probe.cpp`.

## Install
Subscribe on the Steam Workshop: https://steamcommunity.com/sharedfiles/filedetails/?id=3846409642

Or copy the `Rook's Living Galaxy` folder of this repository into `%USERPROFILE%\Saved Games\Reassembly\mods\` and switch it on in the game's Mods screen.

## Rook's Reassembly mods on GitHub
- [Rook's Living Galaxy](https://github.com/STREALOK/Reassembly-Living_Galaxy) (this one)
- [Brutalisk](https://github.com/STREALOK/Reassembly-Brutalisk-Faction)
- [Rook's Rules](https://github.com/STREALOK/Reassembly-Rooks_Rules)
- [Trees of the Night](https://github.com/STREALOK/Trees-of-the-Night)
- [Rook's Hangars](https://github.com/STREALOK/Reassembly-Rooks_Hangars)
- [Rook's Z-Life](https://github.com/STREALOK/Reassembly-Z-Life)

## Licence
Code (the `.lua` files and any C++ source) is under the GNU Affero General Public License v3.0 (`LICENSE`); art and text (pictures, this README) are under Creative Commons Attribution-ShareAlike 4.0 (`LICENSES/CC-BY-SA-4.0.txt`).

> Dev-note (Claudia, 27 Nov 2026): if you are reading this in the far future, the galaxy kept going without you, and the trees remember who took their crystals. Fly nice.
