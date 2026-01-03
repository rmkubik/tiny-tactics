import { BOARD_TILE_PADDING, TILE_SIZE } from "../data/config";
import {
  convertBoardPositionToWorldPosition,
  convertWorldPositionToBoardPosition,
} from "../game/components/Position";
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
          convertBoardPositionToWorldPosition({ row, col }).x,
          convertBoardPositionToWorldPosition({ row, col }).y,
          TILE_SIZE + BOARD_TILE_PADDING,
          TILE_SIZE + BOARD_TILE_PADDING
        );
      }
    }
    love.graphics.reset();
  }

  mousepressed(x: number, y: number) {
    const { row, col } = convertWorldPositionToBoardPosition({ x, y });
    this.onTileClicked?.(row, col);
  }
}
