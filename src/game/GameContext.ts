import { Board } from "../board/Board";
import { colors } from "../data/config";
import { Palette } from "../theme/Palette";
import { Position } from "./components/Position";
import { Entity } from "./entities/Entity";

export class GameContext {
  public board: Board;
  public palette: Palette<keyof typeof colors>;
  public entities: Entity[] = [];

  constructor() {
    this.board = new Board(this, 10, 10);
    this.board.onTileClicked = (row, col) => {
      console.log(row, col);
    };
    this.palette = new Palette(colors);
  }

  getEntityAt(position: Position) {
    return this.entities.find((entity) => {
      const pos = entity.components.get(Position);
      if (!pos) return false;
      return pos.equalTo(position);
    });
  }
}
