const fs = require("node:fs");
const vm = require("node:vm");
const assert = require("node:assert/strict");

const sandbox = { window: {} };
const source = fs.readFileSync("src/data/registry.js", "utf8");
vm.runInNewContext(source, sandbox, { filename: "src/data/registry.js" });
const registry = sandbox.window.Minecraft2DRegistry;

assert.ok(registry, "registry must attach to window");
assert.equal(registry.schemaVersion, 2);
assert.equal(registry.generatorVersion, 2);
assert.ok(Object.keys(registry.blocks).length >= 19);
assert.ok(Object.keys(registry.items).length >= 20);

for (const [key, block] of Object.entries(registry.blocks)) {
  assert.equal(block.id, Number(key), `block ID mismatch for ${key}`);
  assert.equal(typeof block.name, "string", `block ${key} needs a name`);
  assert.equal(typeof block.solid, "boolean", `block ${key} needs solid metadata`);
  assert.equal(typeof block.hardness, "number", `block ${key} needs hardness metadata`);
  if (block.drop) assert.ok(registry.items[block.drop], `missing drop item ${block.drop} for block ${key}`);
  if (block.requiredTool) assert.ok(block.bestTool, `required-tool block ${key} needs bestTool`);
}

for (const [key, item] of Object.entries(registry.items)) {
  assert.ok(Number.isInteger(item.maxStack) && item.maxStack >= 1, `invalid stack limit for ${key}`);
  if (item.block) assert.ok(registry.blocks[item.block], `missing block ID ${item.block} for item ${key}`);
  if (item.durability) assert.equal(item.maxStack, 1, `tools must not stack: ${key}`);
}

for (const recipe of registry.recipes) {
  assert.ok(registry.items[recipe.output.id], `missing output item in recipe ${recipe.id}`);
  for (const itemId of Object.keys(recipe.ingredients)) {
    assert.ok(registry.items[itemId], `missing ingredient ${itemId} in recipe ${recipe.id}`);
  }
}

assert.equal(registry.blocks[3].drop, "cobblestone");
assert.equal(registry.blocks[11].minTier, 2);
assert.equal(registry.blocks[4].unbreakable, true);
assert.ok(registry.blocks[5].gravity, "sand should opt into the block processor");
assert.ok(registry.recipes.find((r) => r.id === "stone_pickaxe").ingredients.cobblestone);

console.log("Minecraft2D registry tests passed.");
