// PROTOTYPE - NOT FOR PRODUCTION
// Question: Một game hành động ninja kiểu game Java Nokia (Teamobi) có vui để chơi 10 phút không?
// Date: 2026-11-26
// Every tuning value lives here, each with value, min, max and step. The game reads them live
// through tune.<name> (index.html); the tweak panel, an add-on, writes them back here.
window.CONFIG = {
  seed: 1, // every gameplay random call reads rng(), seeded from this (or ?seed= in the address)
  volume: { value: 0.5, min: 0, max: 1, step: 0.05 },
  // Ninja (the screen is 176 x 208 px)
  walk_speed: { value: 62, min: 30, max: 120, step: 2 },            // px/s
  jump_speed: { value: 185, min: 100, max: 300, step: 5 },          // px/s upward at take-off
  gravity: { value: 520, min: 200, max: 1000, step: 10 },           // px/s²
  attack_cooldown: { value: 0.3, min: 0.1, max: 0.8, step: 0.02 },  // s between slashes
  attack_reach: { value: 22, min: 10, max: 40, step: 1 },           // px in front of the ninja
  player_hp: { value: 50, min: 10, max: 200, step: 5 },             // HP at level 1
  player_mp: { value: 20, min: 0, max: 100, step: 2 },              // MP at level 1
  player_atk: { value: 7, min: 1, max: 30, step: 1 },               // damage per slash at level 1
  hp_per_level: { value: 12, min: 0, max: 50, step: 1 },
  mp_per_level: { value: 4, min: 0, max: 20, step: 1 },
  atk_per_level: { value: 2, min: 0, max: 10, step: 1 },
  mp_regen: { value: 1.2, min: 0, max: 10, step: 0.1 },             // MP per second
  shuriken_mp: { value: 4, min: 0, max: 20, step: 1 },              // MP per throw
  shuriken_speed: { value: 170, min: 60, max: 400, step: 10 },      // px/s
  shuriken_mult: { value: 1.3, min: 0.5, max: 3, step: 0.1 },       // × slash damage
  crit_chance: { value: 0.1, min: 0, max: 0.5, step: 0.01 },        // a crit deals ×2
  invuln_time: { value: 0.9, min: 0.2, max: 2, step: 0.05 },        // s of blinking after a hit
  start_potions: { value: 2, min: 0, max: 9, step: 1 },
  potion_heal: { value: 0.4, min: 0.1, max: 1, step: 0.05 },        // share of max HP
  potion_drop: { value: 0.15, min: 0, max: 1, step: 0.01 },         // chance per enemy
  exp_base: { value: 20, min: 5, max: 100, step: 1 },               // EXP for level 1 to 2
  exp_growth: { value: 1.5, min: 1, max: 3, step: 0.1 },            // need = base × level^growth
  // Nấm Độc: hops at you
  mush_hp: { value: 16, min: 1, max: 100, step: 1 },
  mush_atk: { value: 5, min: 0, max: 40, step: 1 },
  mush_speed: { value: 42, min: 10, max: 120, step: 2 },            // px/s while hopping
  mush_hop: { value: 150, min: 50, max: 300, step: 5 },             // px/s upward
  mush_exp: { value: 6, min: 1, max: 50, step: 1 },
  // Quạ Đen: circles, then dives
  crow_hp: { value: 14, min: 1, max: 100, step: 1 },
  crow_atk: { value: 7, min: 0, max: 40, step: 1 },
  crow_speed: { value: 45, min: 10, max: 120, step: 2 },
  crow_dive: { value: 125, min: 40, max: 300, step: 5 },            // px/s in a dive
  crow_exp: { value: 9, min: 1, max: 50, step: 1 },
  // Sói Xám: crouches (the warning), then dashes
  wolf_hp: { value: 34, min: 1, max: 200, step: 1 },
  wolf_atk: { value: 10, min: 0, max: 40, step: 1 },
  wolf_speed: { value: 36, min: 10, max: 120, step: 2 },
  wolf_dash: { value: 155, min: 60, max: 300, step: 5 },            // px/s in a dash
  wolf_windup: { value: 0.45, min: 0.1, max: 1.5, step: 0.05 },     // s of warning before a dash
  wolf_exp: { value: 14, min: 1, max: 80, step: 1 },
  // Hổ Vương: the boss
  boss_hp: { value: 320, min: 50, max: 1500, step: 10 },
  boss_atk: { value: 14, min: 0, max: 60, step: 1 },
  boss_speed: { value: 32, min: 10, max: 120, step: 2 },
  boss_rocks: { value: 3, min: 1, max: 8, step: 1 },                // rocks per roar (+2 when enraged)
  boss_exp: { value: 100, min: 1, max: 500, step: 5 },
  // How many of each enemy per zone
  z1_mush: { value: 5, min: 1, max: 12, step: 1 },
  z2_mush: { value: 3, min: 0, max: 12, step: 1 },
  z2_crow: { value: 4, min: 0, max: 12, step: 1 },
  z3_wolf: { value: 3, min: 0, max: 12, step: 1 },
  z3_crow: { value: 2, min: 0, max: 12, step: 1 },
  z3_mush: { value: 2, min: 0, max: 12, step: 1 },
};
