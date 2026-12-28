/** Which sets this module has. What the rest of the code needs to know about them is in scripts/looks. */

export const MODULE_ID = "sogrom-dnd-dice-species";

/** The sets, by the series they're from. Each is a folder under `assets/dice`. */
export const GROUPS = {
  Handbook: ["aasimar", "dragonborn", "dwarf", "elf", "gnome", "goliath", "halfling", "human", "orc", "tiefling"],
  Eberron: ["changeling", "kalashtar", "khoravar", "shifter", "warforgedkin"],
  Ravenloft: ["dhampir", "hexblood", "lupin", "reborn"],
  WorldOfWarcraft: ["dracthyr", "draenei", "earthen", "forsaken", "goblin", "haranir", "mechagnome", "pandaren", "tauren", "troll", "vulpera", "worgen"]
};
