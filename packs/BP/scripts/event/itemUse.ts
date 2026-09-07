import {
  world,
} from "@minecraft/server";
import { toolId } from "../lib/variable";
import { getBlockFromView } from "../function/getBlockFromViewDirection";
import { copyStructure } from "../function/copyStructure";
import { pasteStructure } from "../function/pasteStructure";

world.afterEvents.itemUse.subscribe(({ itemStack: item, source: player }) => {
  if (!item) return;
  if(item.typeId!==toolId) return;
  const block = getBlockFromView(player);
  if (!block) return;
  if(player.isSneaking){
    copyStructure(player,block.location)
  }
  pasteStructure(player, block.location);

  }
);
