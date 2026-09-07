import { world } from "@minecraft/server";
import { apiInventory } from "../lib/player/inventory";
import { toolId } from "../lib/variable";

world.afterEvents.playerSpawn.subscribe(({ player, initialSpawn }) => {
  if (!initialSpawn) return;
  if (player.hasTag("first_spawn")) return;
  apiInventory.addItem(player, toolId, 1);
  player.addTag("first_spawn");
});
