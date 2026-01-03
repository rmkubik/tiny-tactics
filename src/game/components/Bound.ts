import { Entity } from "../entities/Entity";
import { Component } from "./Component";

export class Bound extends Component {
  public x: number;
  public y: number;
  public width: number;
  public height: number;

  constructor({
    x,
    y,
    width,
    height,
  }: {
    x: number;
    y: number;
    width: number;
    height: number;
  }) {
    super();

    this.x = x;
    this.y = y;
    this.width = width;
    this.height = height;
  }

  intersects(other: Bound) {
    const myMinX = this.x;
    const myMaxX = this.x + this.width;
    const myMinY = this.y;
    const myMaxY = this.y + this.height;

    const otherMinX = other.x;
    const otherMaxX = other.x + other.width;
    const otherMinY = other.y;
    const otherMaxY = other.y + other.height;

    return (
      myMinX <= otherMaxX &&
      myMaxX >= otherMinX &&
      myMinY <= otherMaxY &&
      myMaxY >= otherMinY
    );
  }
}
