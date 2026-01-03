import { Ability } from "../abilities/Ability";
import { Entity } from "../entities/Entity";
import { GameContext } from "../GameContext";
import { Component } from "./Component";
import { Position } from "./Position";

export class OnPlaceAbility extends Component {
  constructor(public ability: Ability) {
    super();
  }

  executeAt(actor: Entity, position: Position, context: GameContext) {
    this.ability.executeAt(actor, position, context);
  }
}
