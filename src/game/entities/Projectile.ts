import { COMPENDIUM_FRAME_SIZE, PROJECTILE_SPEED } from "../../data/config";
import { Ability } from "../abilities/Ability";
import { Alive } from "../components/Alive";
import { Bound } from "../components/Bound";
import { OnCollideAbility } from "../components/OnCollideAbility";
import { Position } from "../components/Position";
import { SpriteSheet } from "../components/SpriteSheet";
import { Velocity } from "../components/Velocity";
import { Entity } from "./Entity";

export class Projectile extends Entity {
  constructor() {
    super();
    this.components.add(new Position({ x: 0, y: 0 }));
    this.components.add(
      new SpriteSheet({
        /**
         * TODO:
         * Right now I have to manually copy this list of images to dist by
         * running npm run build.
         */
        assetPath: "assets/projectiles/fireball.png",
        frameWidth: COMPENDIUM_FRAME_SIZE,
        frameHeight: COMPENDIUM_FRAME_SIZE,
      })
    );
    this.components.add(new Velocity(0, 0));
    this.components.add(
      new Bound({
        x: 0,
        y: 0,
        width: COMPENDIUM_FRAME_SIZE,
        height: COMPENDIUM_FRAME_SIZE,
      })
    );
    this.components.add(
      new OnCollideAbility(
        new Ability({ type: { type: "damage" }, pattern: { type: "point" } })
      )
    );
    this.components.add(new Alive());
  }
}
