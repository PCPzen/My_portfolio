import Phaser from "phaser";

/**
 * BootScene:
 * - preload(): โหลดสไปรต์ (placeholder)
 * - create(): ไปฉาก shooter
 */
export default class BootScene extends Phaser.Scene {
  constructor() {
    super("boot");
  }

  preload() {
    this.load.image("player", "https://dummyimage.com/40x24/00ffff/000.png&text=>");
    this.load.image("bullet", "https://dummyimage.com/6x12/ffffff/000.png&text=%20");
    this.load.image("enemy", "https://dummyimage.com/24x16/fuchsia/000.png&text=%20");
  }

  create() {
    this.scene.start("shooter");
  }
}
