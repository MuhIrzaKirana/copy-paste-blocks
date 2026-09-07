import { InvalidStructureError, Player, Vector3 } from "@minecraft/server";
import { structure } from "../lib/structure/structure";
import { screenDisplay } from "../lib/player/onScreenDisplay";

export function pasteStructure(player: Player, location: Vector3) {
  try{
    structure.place(player.id, player.dimension, location);
  } catch (error) {
    if (error instanceof InvalidStructureError) {
      screenDisplay.nothingToPaste(player);
      player.playSound("random.break");
      return;
      }
    console.warn(`Failed to paste structure: ${error}`);
    screenDisplay.error(player);
    }
}
