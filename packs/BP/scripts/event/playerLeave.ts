import { system, world } from "@minecraft/server";
import { cooldown } from "../lib/player/cooldown";
import { structure } from "../lib/structure/structure";

world.beforeEvents.playerLeave.subscribe(({ player: player }) => {
  cooldown.delete(player.id);
  system.run(()=>{
    structure.delete(player.id)
  })
});
