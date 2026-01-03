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
import { Health } from "./game/components/Health";
import { Bound } from "./game/components/Bound";
import { OnCollideAbility } from "./game/components/OnCollideAbility";
import { Alive } from "./game/components/Alive";
import { IgnoreCollisionWith } from "./game/components/IgnoreCollisionWith";

let context = new GameContext();

love.load = () => {
  context.board.onTileClicked = (row, col) => {
    const player = context.entities[0];
    if (!player) return;
    const playerPos = player.components.get(Position);
    if (!playerPos) return;
    playerPos.set({ row, col });
    player.components
      .get(OnPlaceAbility)
      ?.executeAt(player, playerPos, context);
  };

  const player = new Soldier();
  player.components.add(
    new OnPlaceAbility(
      new Ability({
        type: { type: "entity", entity: Projectile },
        pattern: { type: "cross" },
      })
    )
  );
  context.entities.push(player);

  const enemy = new Soldier();
  enemy.components.get(Position)?.set({ row: 3, col: 3 });
  context.entities.push(enemy);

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
    const health = entity.components.get(Health);
    const alive = entity.components.get(Alive);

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
    if (position && spriteSheet?.image && alive?.isAlive) {
      love.graphics.draw(
        spriteSheet.image,
        spriteSheet.frames[0],
        position.x,
        position.y,
        0,
        GAME_SCALE
      );
    }

    if (position && health?.spriteSheet?.image && alive?.isAlive) {
      love.graphics.draw(
        health.spriteSheet.image,
        health.spriteSheet.frames[0],
        position.x + 16,
        position.y + 16,
        0,
        GAME_SCALE
      );
      love.graphics.print(
        health.current.toString(),
        position.x + 12 * GAME_SCALE,
        position.y + 12 * GAME_SCALE
      );
    }
  });
};

love.update = (dt) => {
  context.entities.forEach((entity) => {
    if (!entity.components.get(Alive)?.isAlive) return;

    const velocity = entity.components.get(Velocity);
    const position = entity.components.get(Position);

    if (!velocity || !position) return;

    position.add(velocity.scale(dt));

    const bound = entity.components.get(Bound);

    if (!bound) return;

    const positionedBound = new Bound({
      x: position.x + bound.x,
      y: position.y + bound.y,
      width: bound.width,
      height: bound.height,
    });

    context.entities.forEach((otherEntity) => {
      if (!otherEntity.components.get(Alive)?.isAlive) return;

      // We cannot collide with ourselves
      if (entity === otherEntity) return;
      if (
        entity.components.get(IgnoreCollisionWith)?.list.includes(otherEntity)
      )
        return;

      const otherBound = otherEntity.components.get(Bound);
      const otherPosition = otherEntity.components.get(Position);

      if (!otherBound || !otherPosition) return;

      const otherPositionedBound = new Bound({
        x: otherPosition.x + otherBound.x,
        y: otherPosition.y + otherBound.y,
        width: otherBound.width,
        height: otherBound.height,
      });

      if (positionedBound.intersects(otherPositionedBound)) {
        entity.components
          .get(OnCollideAbility)
          ?.executeOn(entity, otherEntity, context);
        /**
         * TODO:
         * This cannot belong here forever, but it will kill
         * projectiles fine for now as soon as they collide.
         */
        entity.components.get(Alive)?.set(false);
      }
    });
  });
};

love.mousepressed = (x, y, button) => {
  context.board.mousepressed(x, y);
};
