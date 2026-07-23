# Arcane Survival

Arcane Survival is a browser/mobile-friendly survival roguelite prototype built with **Vite**, **TypeScript**, **Phaser**, and **Matter.js**. It focuses on endless waves, kill-count victory progression, touch controls, large magical effects, artifacts, fruit/manual skills, and a sci-fi menu shell.

## Install

```bash
npm install
```

## Run locally

```bash
npm run dev
```

Open the Vite URL on desktop or a mobile device on the same network. The Phaser canvas uses `Scale.FIT` and centered layout for responsive browser and mobile play.

## Build

```bash
npm run build
```

## Controls

- **Desktop:** Arrow keys move the player.
- **Mobile/touch:** Drag the on-screen joystick in the lower-left corner.
- **Pause:** Tap the pause button in the upper-right corner to open a status panel.
- **Manual skill:** Use the compact middle-right manual skill button.
- **Fruit switching:** Tap the fruit panel near the lower-left HUD area to switch between Magma Fruit and Lightning Fruit.

## Gameplay systems

- Endless enemy waves with melee, ranged, elite, and boss enemies.
- Victory metric is tracked by kill count only.
- Matter.js bodies are used for the player, enemies, projectiles, AoE zones, knockback, shockwave semantics, boss/enemy bodies, and pickup-style chest interactions.
- XP collection, level-ups, three-card skill selection, reroll messaging, level 1-7 skill progression, level-7 trait selection, and max-skill combination messaging.
- HUD includes FPS, health, level, XP, kill count, currencies, skills, and combination hints.
- Damage indicators, screen shake, colored zones, jagged lightning rendering hooks, and audio hook calls are included for effects integration.

## Skills

Base automated skills include Lightning Spear, Lightning Orb, Meteor Shower, Asteroid, Firework, Zeus Transformation, Earthquake, Arcane Rift, Water Prison, and Dark Pact. Zeus Transformation represents Mjolnir Slam, Mjolnir Throw, and Final Wipe behavior through its combined cast profile.

Manual fruit skills include:

- **Magma Fruit:** Magma Shower, Volcanic Charge, Great Magma Hound, Volcanic Storm, Volcanic Lightning, Volcanic Thunderstorm.
- **Lightning Fruit:** Electrical Dragon, Thunderstorm I, Thunderstorm II, Lightning Judgement Burst, Thunder Bomb, Lightning Assault.

## Artifacts

Treasure chests spawn every 30 seconds. Opening a chest pauses the game and presents three vertical artifact cards. The artifact table contains 30 artifacts with these rarity weights:

- common: 50%
- uncommon: 20%
- rare: 10%
- epic: 8%
- legendary: 5.5%
- mystical: 4.5%
- exotic: 2%

The exotic **Magma Beast** artifact has a 2% rarity bucket and grants x10 all skill damage, +250% AoE, -100% cooldown, and enhanced Lightning AoE damage/radius.

## Asset upload and media settings

The app includes an in-game file input for uploaded floor texture/media. It is currently wired as a UI setting hook so designers can connect selected image/video files to the Phaser floor renderer without changing the gameplay systems. FPS is visible in the HUD, and the Vite/Phaser configuration is ready for exposing additional FPS caps in settings.

## Development notes

- Main entry point: `src/main.ts`
- Content definitions: `src/systems/content.ts`
- Global mobile/canvas styles: `src/style.css`
