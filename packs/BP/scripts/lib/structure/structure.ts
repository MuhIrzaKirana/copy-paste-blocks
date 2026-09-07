import {
  Dimension,
  InvalidStructureError,
  StructureSaveMode,
  Vector3,
  world,
} from "@minecraft/server";
import { STRUCTURE_NAMESPACE } from "../variable";

export const structure = new (class ApiStructure {
  private readonly namespace = STRUCTURE_NAMESPACE;
  getId(id: string) {
    return `${this.namespace}:${id}`;
  }
  create(id: string, dimension: Dimension, from: Vector3, to: Vector3): void {
    world.structureManager.createFromWorld(
      this.getId(id),
      dimension,
      from,
      to,
      { saveMode: StructureSaveMode.Memory, includeEntities: false },
    );
  }
  place(id: string, dimension: Dimension, location: Vector3) {
    world.structureManager.place(this.getId(id), dimension, location);
  }
  delete(id: string) {
    try{
    world.structureManager.delete(this.getId(id));
    } catch (error) {
    if (error instanceof InvalidStructureError) return;

    throw error;
  }
  }
})();
