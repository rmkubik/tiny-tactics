import { PROJECTILE_SPEED } from "../../data/config";
import { initArray } from "../../functional/initArray";
import { Health } from "../components/Health";
import { IgnoreCollisionWith } from "../components/IgnoreCollisionWith";
import { Position } from "../components/Position";
import { SpriteSheet } from "../components/SpriteSheet";
import { Velocity } from "../components/Velocity";
import { Entity } from "../entities/Entity";
import { GameContext } from "../GameContext";

type EntityConstructor<T extends Entity = Entity> = new (...args: any[]) => T;

export type AbilityType =
  | { type: "entity"; entity: EntityConstructor }
  | { type: "damage" };
export type AbilityPattern = { type: "cross" } | { type: "point" };

export class Ability {
  public type: AbilityType;
  public pattern: AbilityPattern;

  constructor({
    type,
    pattern,
  }: {
    type: AbilityType;
    pattern: AbilityPattern;
  }) {
    this.type = type;
    this.pattern = pattern;
  }

  executeAt(actor: Entity, position: Position, context: GameContext) {
    const type = this.type;
    switch (type.type) {
      case "entity":
        switch (this.pattern.type) {
          case "cross":
            const projectiles = initArray(4, 0).map(() =>
              this.spawnEntityAt(type.entity, position, context)
            );

            projectiles.forEach((projectile, index) => {
              projectile.components.add(
                new IgnoreCollisionWith([...projectiles, actor])
              );

              const speeds: Array<["x" | "y", number]> = [
                ["x", -PROJECTILE_SPEED],
                ["x", +PROJECTILE_SPEED],
                ["y", -PROJECTILE_SPEED],
                ["y", +PROJECTILE_SPEED],
              ];
              const velocity = projectile.components.get(Velocity);
              if (velocity) {
                velocity[speeds[index][0]] = speeds[index][1];
              }
            });
            break;
          default:
            throw new Error(
              `Tried to execute Ability(${this.type}) at ${
                (position.x, position.y)
              }, but pattern ${this.pattern} is not supported.`
            );
        }
        break;
      case "damage":
        switch (this.pattern.type) {
          case "point":
            const target = context.getEntityAt(position);
            if (target) {
              target.components.get(Health)?.adjust(-1);
            }
            break;
          default:
            throw new Error(
              `Tried to execute Ability(${this.type}) at ${
                (position.x, position.y)
              }, but pattern ${this.pattern} is not supported.`
            );
        }
        break;
      default:
        throw new Error(
          `Tried to execute Ability(${this.type}) at ${
            (position.x, position.y)
          }, but type is not supported.`
        );
    }
  }

  private spawnEntityAt(
    E: EntityConstructor,
    position: Position,
    context: GameContext
  ) {
    const entity = new E();
    context.entities.push(entity);
    entity.components.get(SpriteSheet)?.load();
    entity.components.get(Position)?.set(position.asWorldPosition());
    return entity;
  }
}
