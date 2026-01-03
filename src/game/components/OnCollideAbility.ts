import { Ability } from "../abilities/Ability";
import { Entity } from "../entities/Entity";
import { GameContext } from "../GameContext";
import { Component } from "./Component";
import { Position } from "./Position";

export class OnCollideAbility extends Component {
  constructor(public ability: Ability) {
    super();
  }

  executeOn(actor: Entity, entity: Entity, context: GameContext) {
    const pos = entity.components.get(Position);
    if (!pos)
      throw new Error(
        `Tried to execute OnCollideAbility on entity without a Position.`
      );
    this.ability.executeAt(actor, pos, context);
  }
}
