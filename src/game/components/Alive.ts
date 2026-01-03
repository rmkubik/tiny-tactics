import { Component } from "./Component";

export class Alive extends Component {
  constructor(public isAlive: boolean = true) {
    super();
  }

  set(isAlive: boolean) {
    this.isAlive = isAlive;
  }
}
