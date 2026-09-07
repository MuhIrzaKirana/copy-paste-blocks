import { Player, world } from "@minecraft/server";
import { apiInventory } from "../lib/player/inventory";
import { toolId } from "../lib/variable";
import { pasteStructure } from "../function/pasteStructure";

world.afterEvents.entityHitBlock.subscribe(({damagingEntity:entity,hitBlock:block})=>{
    if (!(entity instanceof Player)) return;
    const heldItem = apiInventory.getHeldItem(entity);
    if(heldItem?.typeId !== toolId) return;
    pasteStructure(entity, block.location);


})