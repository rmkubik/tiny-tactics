import { Component } from "./Component";

export class Velocity extends Component {
  constructor(public x: number, public y: number) {
    super();
  }

  scale(scalar: number) {
    return {
      x: this.x * scalar,
      y: this.y * scalar,
    };
  }
}
