import { Color } from "./Color";

export class Palette<ColorKey extends string> {
  constructor(public colors: Record<ColorKey, Color>) {}

  setColor(colorKey: ColorKey) {
    const color = this.colors[colorKey];
    love.graphics.setColor(color.r, color.g, color.b);
  }
}
