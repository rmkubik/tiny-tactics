export class Color {
  constructor(public r: number, public g: number, public b: number) {}

  static fromHex(hex: string) {
    hex.replace("#", "");

    const rString = hex.slice(0, 2);
    const gString = hex.slice(2, 4);
    const bString = hex.slice(4);

    const r = parseInt(rString, 16) / 255;
    const g = parseInt(gString, 16) / 255;
    const b = parseInt(bString, 16) / 255;

    return new Color(r, g, b);
  }
}
