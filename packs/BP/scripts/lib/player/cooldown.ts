import { system } from "@minecraft/server";

export const cooldown = new (class Cooldown {
  private readonly cooldowns = new Map<string, number>();

  set(id: string, ticks:number) {
    this.cooldowns.set(id, system.currentTick + ticks);
  }
  isActive(id: string) {
    const expiresAt = this.cooldowns.get(id);
    if (expiresAt === undefined) {
      return false;
    }
    if (system.currentTick >= expiresAt) {
      this.cooldowns.delete(id);
      return false;
    }
    return true;
  }
  delete(id: string) {
    this.cooldowns.delete(id);
  }
})();
