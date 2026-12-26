/* Minecraft2D shared content registry.
 * Keep stable numeric block IDs and item IDs: worlds persist block IDs in edit maps.
 * New gameplay content belongs here before behavior is added to the runtime.
 */
(function (root) {
  "use strict";

  const blocks = {
    0:  { id: 0, key: "air", name: "空氣", solid: false, transparent: true, hardness: 0, drop: null, bestTool: null, requiredTool: null, light: 0, texture: 0 },
    1:  { id: 1, key: "grass", name: "草方塊", solid: true, hardness: 0.6, drop: "grass", bestTool: "shovel", requiredTool: null, texture: 1 },
    2:  { id: 2, key: "dirt", name: "泥土", solid: true, hardness: 0.5, drop: "dirt", bestTool: "shovel", requiredTool: null, texture: 2 },
    3:  { id: 3, key: "stone", name: "石頭", solid: true, hardness: 1.5, drop: "cobblestone", bestTool: "pickaxe", requiredTool: "pickaxe", minTier: 1, texture: 3 },
    4:  { id: 4, key: "bedrock", name: "基岩", solid: true, hardness: -1, drop: null, bestTool: null, requiredTool: null, unbreakable: true, texture: 4 },
    5:  { id: 5, key: "sand", name: "沙子", solid: true, hardness: 0.5, drop: "sand", bestTool: "shovel", requiredTool: null, gravity: true, texture: 5 },
    6:  { id: 6, key: "oak_log", name: "橡木原木", solid: true, hardness: 2, drop: "wood", bestTool: "axe", requiredTool: null, flammable: true, texture: 6 },
    7:  { id: 7, key: "oak_leaves", name: "橡木樹葉", solid: true, hardness: 0.2, drop: "leaves", bestTool: "shears", requiredTool: null, transparent: true, flammable: true, texture: 7 },
    8:  { id: 8, key: "chest", name: "箱子", solid: true, hardness: 2.5, drop: "chest", bestTool: "axe", requiredTool: null, interact: "chest", texture: 8 },
    9:  { id: 9, key: "crafting_table", name: "工作台", solid: true, hardness: 2.5, drop: "crafting", bestTool: "axe", requiredTool: null, interact: "crafting", texture: 9 },
    10: { id: 10, key: "coal_ore", name: "煤礦", solid: true, hardness: 3, drop: "coal", bestTool: "pickaxe", requiredTool: "pickaxe", minTier: 1, texture: 10 },
    11: { id: 11, key: "iron_ore", name: "鐵礦", solid: true, hardness: 3, drop: "iron", bestTool: "pickaxe", requiredTool: "pickaxe", minTier: 2, texture: 11 },
    12: { id: 12, key: "water", name: "水", solid: false, transparent: true, liquid: true, hardness: 100, drop: null, bestTool: null, requiredTool: null, texture: 12 },
    13: { id: 13, key: "oak_planks", name: "橡木木材", solid: true, hardness: 2, drop: "planks", bestTool: "axe", requiredTool: null, flammable: true, texture: 13 },
    14: { id: 14, key: "torch", name: "火把", solid: false, transparent: true, hardness: 0, drop: "torch", bestTool: null, requiredTool: null, light: 14, texture: 14 },
    15: { id: 15, key: "snow_grass", name: "雪地草方塊", solid: true, hardness: 0.6, drop: "grass", bestTool: "shovel", requiredTool: null, texture: 15 },
    16: { id: 16, key: "ice", name: "冰", solid: true, hardness: 0.5, drop: "stone", bestTool: "pickaxe", requiredTool: null, transparent: true, texture: 16 },
    17: { id: 17, key: "furnace", name: "熔爐", solid: true, hardness: 3.5, drop: "furnace", bestTool: "pickaxe", requiredTool: "pickaxe", minTier: 1, interact: "furnace", texture: 17 },
    18: { id: 18, key: "cobblestone", name: "鵝卵石", solid: true, hardness: 2, drop: "cobblestone", bestTool: "pickaxe", requiredTool: null, texture: 18 }
  };

  const items = {
    grass: { name: "草方塊", block: 1, maxStack: 64 },
    dirt: { name: "泥土", block: 2, maxStack: 64 },
    stone: { name: "石頭", block: 3, maxStack: 64 },
    sand: { name: "沙子", block: 5, maxStack: 64 },
    wood: { name: "橡木原木", block: 6, maxStack: 64 },
    leaves: { name: "橡木樹葉", block: 7, maxStack: 64 },
    chest: { name: "箱子", block: 8, maxStack: 64 },
    crafting: { name: "工作台", block: 9, maxStack: 64 },
    coal: { name: "煤炭", block: 10, maxStack: 64 },
    iron: { name: "鐵礦", block: 11, maxStack: 64 },
    planks: { name: "橡木木材", block: 13, maxStack: 64 },
    torch: { name: "火把", block: 14, maxStack: 64 },
    furnace: { name: "熔爐", block: 17, maxStack: 64 },
    cobblestone: { name: "鵝卵石", block: 18, maxStack: 64 },
    stick: { name: "木棒", glyph: "🪵", maxStack: 64 },
    iron_ingot: { name: "鐵錠", glyph: "⬜", maxStack: 64 },
    bread: { name: "麵包", glyph: "🍞", maxStack: 64 },
    wood_pickaxe: { name: "木鎬", glyph: "⛏", durability: 60, tool: "pickaxe", tier: 1, speed: 2, maxStack: 1 },
    stone_pickaxe: { name: "石鎬", glyph: "⛏", durability: 132, tool: "pickaxe", tier: 2, speed: 4, maxStack: 1 },
    iron_pickaxe: { name: "鐵鎬", glyph: "⛏", durability: 251, tool: "pickaxe", tier: 3, speed: 6, maxStack: 1 },
    wood_axe: { name: "木斧", glyph: "🪓", durability: 60, tool: "axe", tier: 1, speed: 3, maxStack: 1 },
    stone_axe: { name: "石斧", glyph: "🪓", durability: 132, tool: "axe", tier: 2, speed: 5, maxStack: 1 },
    wood_sword: { name: "木劍", glyph: "⚔", durability: 60, tool: "sword", tier: 1, damage: 4, speed: 1, maxStack: 1 }
  };

  const recipes = [
    { id: "planks", name: "橡木木材 ×4", station: "hand", ingredients: { wood: 1 }, output: { id: "planks", count: 4 } },
    { id: "sticks", name: "木棒 ×4", station: "hand", ingredients: { planks: 2 }, output: { id: "stick", count: 4 } },
    { id: "crafting", name: "工作台", station: "hand", ingredients: { planks: 4 }, output: { id: "crafting", count: 1 } },
    { id: "wood_pickaxe", name: "木鎬", station: "workbench", ingredients: { planks: 3, stick: 2 }, output: { id: "wood_pickaxe", count: 1 } },
    { id: "wood_axe", name: "木斧", station: "workbench", ingredients: { planks: 3, stick: 2 }, output: { id: "wood_axe", count: 1 } },
    { id: "wood_sword", name: "木劍", station: "workbench", ingredients: { planks: 2, stick: 1 }, output: { id: "wood_sword", count: 1 } },
    { id: "furnace", name: "熔爐", station: "workbench", ingredients: { cobblestone: 8 }, output: { id: "furnace", count: 1 } },
    { id: "stone_pickaxe", name: "石鎬", station: "workbench", ingredients: { cobblestone: 3, stick: 2 }, output: { id: "stone_pickaxe", count: 1 } },
    { id: "stone_axe", name: "石斧", station: "workbench", ingredients: { cobblestone: 3, stick: 2 }, output: { id: "stone_axe", count: 1 } },
    { id: "iron_pickaxe", name: "鐵鎬", station: "workbench", ingredients: { iron_ingot: 3, stick: 2 }, output: { id: "iron_pickaxe", count: 1 } },
    { id: "torches", name: "火把 ×4", station: "hand", ingredients: { coal: 1, stick: 1 }, output: { id: "torch", count: 4 } }
  ];

  root.Minecraft2DRegistry = Object.freeze({
    schemaVersion: 2,
    generatorVersion: 2,
    blocks: Object.freeze(blocks),
    items: Object.freeze(items),
    recipes: Object.freeze(recipes)
  });
})(window);
