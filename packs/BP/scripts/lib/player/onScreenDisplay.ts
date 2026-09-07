import { Player } from "@minecraft/server";

export const screenDisplay = new (class PlayerScreenDisplay {
  private actionBar(player: Player, message: string) {
    player.onScreenDisplay.setActionBar(message);
  }
  copySuccess(player: Player) {
    this.actionBar(player, "§2Successfully Copied");
  }
  nothingToPaste(player: Player) {
    this.actionBar(player, "§cNothing to Paste");
  }
  error(player: Player) {
    this.actionBar(player, "§cERROR");
  }
})();
