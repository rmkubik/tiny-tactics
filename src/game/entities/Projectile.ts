import { COMPENDIUM_FRAME_SIZE, PROJECTILE_SPEED } from "../../data/config";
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
  }
}
