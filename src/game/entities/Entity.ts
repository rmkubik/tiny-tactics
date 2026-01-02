import { Component } from "../components/Component";

type ComponentConstructor<T extends Component = Component> = new (
  ...args: any[]
) => T;

class Components {
  private items: Map<ComponentConstructor<any>, Component> = new Map();

  add<T extends Component>(component: T) {
    this.items.set(component.constructor as ComponentConstructor<T>, component);
  }

  get<T extends Component>(component: ComponentConstructor<T>): T | null {
    return (this.items.get(component) as T) ?? null;
  }
}

export class Entity {
  public components = new Components();
}
