import { COMPENDIUM_FRAME_SIZE } from "../../data/config";
import { clamp } from "../../math/clamp";
import { Component } from "./Component";
import { SpriteSheet } from "./SpriteSheet";

export class Health extends Component {
  public current: number;
  public max: number;
  /**
   * TODO:
   * Don't tell the cops that my component owns an instance
   * of another component!
   */
  public spriteSheet: SpriteSheet;

  constructor({ current, max }: { current: number; max: number }) {
    super();

    this.current = current;
    this.max = max;
    this.spriteSheet = new SpriteSheet({
      assetPath: "assets/icons/heart.png",
      frameWidth: COMPENDIUM_FRAME_SIZE,
      frameHeight: COMPENDIUM_FRAME_SIZE,
    });
    /**
     * TODO:
     * We may want to split RenderHealth from Health. I think we might
     * want to separate these concepts in the future. I think it is
     * fine for now though.
     */
    this.spriteSheet.load();
  }

  adjust(amount: number) {
    this.current = clamp(this.current + amount, 0, this.max);
  }
}
