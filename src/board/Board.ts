import { TILE_SIZE } from "../data/config";
import { GameContext } from "../game/GameContext";

export class Board {
  public onTileClicked?: (row: number, col: number) => void;

  constructor(
    private context: GameContext,
    public width: number,
    public height: number
  ) {}

  draw() {
    for (let row = 0; row < this.height; row += 1) {
      for (let col = 0; col < this.width; col += 1) {
        const isEven = (row + col) % 2 === 0;
        if (isEven) {
          this.context.palette.setColor("forestGreen");
        } else {
          this.context.palette.setColor("darkForestGreen");
        }
        love.graphics.rectangle(
          "fill",
          col * TILE_SIZE,
          row * TILE_SIZE,
          TILE_SIZE,
          TILE_SIZE
        );
      }
    }
    love.graphics.reset();
  }

  mousepressed(x: number, y: number) {
    const row = Math.floor(y / TILE_SIZE);
    const col = Math.floor(x / TILE_SIZE);
    this.onTileClicked?.(row, col);
  }
}
