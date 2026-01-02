import { Image, Quad } from "love.graphics";
import { Component } from "./Component";

export class SpriteSheet extends Component {
  public image: Image | null = null;
  public frames: Quad[] = [];
  private assetPath: string;
  private frameWidth: number;
  private frameHeight: number;

  constructor({
    assetPath,
    frameWidth,
    frameHeight,
  }: {
    assetPath: string;
    frameWidth: number;
    frameHeight: number;
  }) {
    super();

    this.assetPath = assetPath;
    this.frameWidth = frameWidth;
    this.frameHeight = frameHeight;
  }

  private slice() {
    if (!this.image) return;

    const quads = [];
    for (let x = 0; x < this.image.getWidth(); x += this.frameWidth) {
      for (let y = 0; y < this.image.getHeight(); y += this.frameHeight) {
        quads.push(
          love.graphics.newQuad(
            0,
            0,
            this.frameWidth,
            this.frameHeight,
            this.image
          )
        );
      }
    }
    this.frames = quads;
  }

  load(): void {
    /**
     * TODO:
     * Right now I have to manually copy this list of images to dist by
     * running npm run build.
     */
    this.image = love.graphics.newImage(this.assetPath);
    this.image.setFilter("nearest", "nearest");
    this.slice();
  }
}
