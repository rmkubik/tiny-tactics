import { Board } from "../board/Board";
import { colors } from "../data/config";
import { Palette } from "../theme/Palette";

export class GameContext {
  public board: Board;
  public palette: Palette<keyof typeof colors>;

  constructor() {
    this.board = new Board(this, 10, 10);
    this.board.onTileClicked = (row, col) => {
      console.log(row, col);
    };
    this.palette = new Palette(colors);
  }
}
