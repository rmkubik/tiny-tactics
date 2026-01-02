import { Ability } from "../abilities/Ability";
import { GameContext } from "../GameContext";
import { Component } from "./Component";
import { Position } from "./Position";

export class OnPlaceAbility extends Component {
  constructor(public ability: Ability) {
    super();
  }

  executeAt(position: Position, context: GameContext) {
    this.ability.executeAt(position, context);
  }
}
