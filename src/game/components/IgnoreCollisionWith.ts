import { Entity } from "../entities/Entity";
import { Component } from "./Component";

export class IgnoreCollisionWith extends Component {
  constructor(public list: Entity[] = []) {
    super();
  }
}
