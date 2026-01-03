import { BOARD_TILE_PADDING, TILE_SIZE } from "../../data/config";
import { Component } from "./Component";

export type BoardPosition = {
  row: number;
  col: number;
};

export type WorldPosition = {
  x: number;
  y: number;
};

function isWorldPosition(
  position: BoardPosition | WorldPosition
): position is WorldPosition {
  return "x" in position && "y" in position;
}

export function convertBoardPositionToWorldPosition(
  position: BoardPosition
): WorldPosition {
  return {
    x: position.col * (TILE_SIZE + BOARD_TILE_PADDING),
    y: position.row * (TILE_SIZE + BOARD_TILE_PADDING),
  };
}

export function convertWorldPositionToBoardPosition(
  position: WorldPosition
): BoardPosition {
  return {
    col: Math.floor(position.x / (TILE_SIZE + BOARD_TILE_PADDING)),
    row: Math.floor(position.y / (TILE_SIZE + BOARD_TILE_PADDING)),
  };
}

export class Position extends Component {
  private _position: WorldPosition;

  constructor(position: BoardPosition | WorldPosition) {
    super();
    this._position = isWorldPosition(position)
      ? position
      : convertBoardPositionToWorldPosition(position);
  }

  get row() {
    return convertWorldPositionToBoardPosition(this._position).row;
  }

  get col() {
    return convertWorldPositionToBoardPosition(this._position).col;
  }

  get x() {
    return this._position.x;
  }

  get y() {
    return this._position.y;
  }

  set(position: BoardPosition | WorldPosition) {
    this._position = isWorldPosition(position)
      ? position
      : convertBoardPositionToWorldPosition(position);
  }

  add(position: BoardPosition | WorldPosition) {
    const worldPos = isWorldPosition(position)
      ? position
      : convertBoardPositionToWorldPosition(position);

    const newX = this.x + worldPos.x;
    const newY = this.y + worldPos.y;

    this.set({ x: newX, y: newY });
  }

  floorToBoardPosition() {
    this._position = convertBoardPositionToWorldPosition(
      convertWorldPositionToBoardPosition(this._position)
    );
  }

  asWorldPosition(): WorldPosition {
    return this._position;
  }

  equalTo(position: Position) {
    return position.x === this.x && position.y === this.y;
  }
}
