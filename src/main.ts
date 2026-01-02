import { Image } from "love.graphics";
import { GameContext } from "./game/GameContext";
import { Soldier } from "./game/entities/Soldier";
import { Position } from "./game/components/Position";
import { GAME_SCALE } from "./data/config";
import { SpriteSheet } from "./game/components/SpriteSheet";
import { Projectile } from "./game/entities/Projectile";
import { Entity } from "./game/entities/Entity";
import { Velocity } from "./game/components/Velocity";
import { Color } from "./theme/Color";

let context = new GameContext();

let entities: Entity[] = [new Soldier()];

love.load = () => {
  context.board.onTileClicked = (row, col) => {
    const player = entities[0];
    if (!player) return;
    player.components.get(Position)?.set({ row, col });

    const projectile = new Projectile();
    entities.push(projectile);
    projectile.components.get(SpriteSheet)?.load();
    const playerPos = player.components.get(Position);
    if (playerPos) {
      projectile.components.get(Position)?.set(playerPos.asWorldPosition());
    }
  };
  /**
   * TODO:
   * Do we need to preload images for things like projectiles that
   * will be dynamically created later on?
   */
  entities.forEach((entity) => {
    entity.components.get(SpriteSheet)?.load();
  });
};

love.draw = () => {
  context.board.draw();

  entities.forEach((entity) => {
    const position = entity.components.get(Position);
    const spriteSheet = entity.components.get(SpriteSheet);

    /**
     * TODO:
     * I don't really understand the proper way to make this DX not suck.
     * If you go with ECS style, then any Entity can be missing any
     * arbitrary component.
     *
     * You have to check for its presence every single time. This feels
     * dumb because I know I gave soldier a position. I could totally remove
     * it later on... But I have no intention of doing so.
     *
     * But, now I have to keep continuously validating all over my code base
     * that this position exists. It feels weird.
     */
    if (position && spriteSheet?.image) {
      love.graphics.draw(
        spriteSheet.image,
        spriteSheet.frames[0],
        position.x,
        position.y,
        0,
        GAME_SCALE
      );
    }
  });
};

console.log(Color.fromHex("d31212").r);

love.update = (dt) => {
  entities.forEach((entity) => {
    const velocity = entity.components.get(Velocity);
    const position = entity.components.get(Position);

    if (!velocity || !position) return;

    position.add(velocity.scale(dt));
  });
};

love.mousepressed = (x, y, button) => {
  context.board.mousepressed(x, y);
};
