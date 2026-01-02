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
import { OnPlaceAbility } from "./game/components/OnPlaceAbility";
import { Ability } from "./game/abilities/Ability";

let context = new GameContext();

love.load = () => {
  context.board.onTileClicked = (row, col) => {
    const player = context.entities[0];
    if (!player) return;
    const playerPos = player.components.get(Position);
    if (!playerPos) return;
    playerPos.set({ row, col });
    player.components.get(OnPlaceAbility)?.executeAt(playerPos, context);
  };
  const player = new Soldier();
  player.components.add(
    new OnPlaceAbility(new Ability({ type: "projectile", pattern: "cross" }))
  );
  context.entities.push(player);

  /**
   * TODO:
   * Do we need to preload images for things like projectiles that
   * will be dynamically created later on?
   */
  context.entities.forEach((entity) => {
    entity.components.get(SpriteSheet)?.load();
  });
};

love.draw = () => {
  context.board.draw();

  context.entities.forEach((entity) => {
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

love.update = (dt) => {
  context.entities.forEach((entity) => {
    const velocity = entity.components.get(Velocity);
    const position = entity.components.get(Position);

    if (!velocity || !position) return;

    position.add(velocity.scale(dt));
  });
};

love.mousepressed = (x, y, button) => {
  context.board.mousepressed(x, y);
};
