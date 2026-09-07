import { Block, Entity } from "@minecraft/server";

export function getBlockFromView(entity: Entity): Block | undefined {
  const target = entity.getBlockFromViewDirection({ maxDistance: 20 });
  if (!target) return;
  return target.block;
}
