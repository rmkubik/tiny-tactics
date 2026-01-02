import { COMPENDIUM_FRAME_SIZE } from "../../data/config";
import { Position } from "../components/Position";
import { SpriteSheet } from "../components/SpriteSheet";
import { Entity } from "./Entity";

export class Soldier extends Entity {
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
        assetPath:
          "assets/Compendium/Animations/Abysgorn the Leviathan/Abysgorn.png",
        frameWidth: COMPENDIUM_FRAME_SIZE,
        frameHeight: COMPENDIUM_FRAME_SIZE,
      })
    );
  }
}
