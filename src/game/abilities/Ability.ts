import { PROJECTILE_SPEED } from "../../data/config";
import { initArray } from "../../functional/initArray";
import { Position } from "../components/Position";
import { SpriteSheet } from "../components/SpriteSheet";
import { Velocity } from "../components/Velocity";
import { Projectile } from "../entities/Projectile";
import { GameContext } from "../GameContext";

export type AbilityType = "projectile";
export type AbilityPattern = "cross";

export class Ability {
  public type: AbilityType;
  public pattern: AbilityPattern;

  constructor({ type, pattern }: { type: "projectile"; pattern: "cross" }) {
    this.type = type;
    this.pattern = pattern;
  }

  executeAt(position: Position, context: GameContext) {
    switch (this.type) {
      case "projectile":
        switch (this.pattern) {
          case "cross":
            initArray(4, 0)
              .map(() => this.spawnProjectileAt(position, context))
              .forEach((projectile, index) => {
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
              `Tried to execute OnPlaceAbility(${this.type}) at ${
                (position.x, position.y)
              }, but pattern ${this.pattern} is not supported.`
            );
        }
        break;
      default:
        throw new Error(
          `Tried to execute OnPlaceAbility(${this.type}) at ${
            (position.x, position.y)
          }, but type is not supported.`
        );
    }
  }

  private spawnProjectileAt(position: Position, context: GameContext) {
    const projectile = new Projectile();
    context.entities.push(projectile);
    projectile.components.get(SpriteSheet)?.load();
    projectile.components.get(Position)?.set(position.asWorldPosition());
    return projectile;
  }
}
