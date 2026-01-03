import { Color } from "../theme/Color";

export const TILE_SIZE = 48;
export const BOARD_TILE_PADDING = 8;
export const colors = {
  red: new Color(1, 0, 0),
  green: new Color(0, 1, 0),
  white: new Color(1, 1, 1),
  black: new Color(0, 0, 0),
  darkestForestGreen: Color.fromHex("222e14"),
  darkForestGreen: Color.fromHex("39471c"),
  forestGreen: Color.fromHex("5d6527"),
};
export const GAME_SCALE = 3;
export const PROJECTILE_SPEED = 120;
export const COMPENDIUM_FRAME_SIZE = 16;
