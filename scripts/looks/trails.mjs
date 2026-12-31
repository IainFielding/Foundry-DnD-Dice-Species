/**
 * The sets that leave something, by set, and what. Sizes and distances are measured against the size of the die.
 *
 * - `kind`     "powder" is soft and grainy, "ember" burns out, "slime" is wet, "ring" spreads out, and "icon" is one of `icons`
 * - `colours`  each mark is somewhere between the two
 * - `size`     how wide each mark is, and `every`, how far apart they are
 * - `life`     how many seconds each lasts
 * - `strong`   how solid it is, up to 1
 * - `spread`   how far to the side it can land
 * - `walk`     that they're footprints: left, then right, facing the way it's going
 * - `grow`     how much bigger it gets
 * - `glow`     how much of its light spills out
 * - `dull`     that slime has no spots of wet shine on it
 * - `kinds`    what's different for each of the set's kinds, by number, such as { 1: { colours: [...] } }, or null for none
 * - `also`     something else now and then, with how often
 * - `off`      that it only leaves one if a player turns it on
 */
export const TRAILS = {
  lupin: { kind: "icon", icons: ["paw-print"], colours: ["4c5460", "98a4b4"], size: 0.55, every: 0.42, life: 6, strong: 0.85, walk: true },
  haranir: { kind: "icon", icons: ["monstera-leaf", "oak-leaf"], colours: ["1c9c90", "a850c0"], size: 0.55, every: 0.40, life: 6, strong: 0.85, spread: 0.45, glow: 0.35 },
  forsaken: { kind: "slime", colours: ["3c7c10", "98d028"], size: 0.7, every: 0.32, life: 6, strong: 0.85, spread: 0.2, off: true }
};
