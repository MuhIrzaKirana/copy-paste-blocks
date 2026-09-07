import { InvalidStructureError, Player, Vector3 } from "@minecraft/server";
import { structure } from "../lib/structure/structure";
import { cooldown } from "../lib/player/cooldown";
import { screenDisplay } from "../lib/player/onScreenDisplay";

export function copyStructure(player: Player, blockLocation: Vector3) {
  if (cooldown.isActive(player.id)) return;
  try{
    structure.delete(player.id);
    structure.create(player.id, player.dimension, blockLocation, blockLocation);
    cooldown.set(player.id, 10);
    player.playSound("random.click");
    screenDisplay.copySuccess(player);
  } catch (error) {
    if (error instanceof InvalidStructureError) {
      screenDisplay.error(player);
      return;
        }
    console.warn(`Failed to copy structure: ${error}`);
    screenDisplay.error(player);
      }
}
