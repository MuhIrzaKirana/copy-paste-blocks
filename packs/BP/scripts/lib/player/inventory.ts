  import { Entity, EntityComponentTypes, ItemStack, Player } from "@minecraft/server";

  export const apiInventory = new (class ApiInventory {
    addItem(player: Player, itemId: string, amount: number) {
      if (amount <= 0) return;
      player.addItem(new ItemStack(itemId, amount));
    }
    getHeldItem(player:Player){
      const heldItemIndex=player.selectedSlotIndex;
      const inventory=player.getComponent(EntityComponentTypes.Inventory)?.container;
      if(!inventory)return;
      const heldItem=inventory.getItem(heldItemIndex);
      return heldItem
    }
  })();
