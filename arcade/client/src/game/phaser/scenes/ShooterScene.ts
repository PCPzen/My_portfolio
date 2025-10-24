import Phaser from "phaser";

/**
 * ShooterScene:
 * - create(): ผู้เล่น, กลุ่มกระสุน/ศัตรู, ชนกัน, spawn ศัตรู
 * - update(): อ่านอินพุต, ยิง, รีไซเคิลออบเจ็กต์
 * - fire(): ยิงพร้อมคูลดาวน์
 * - saveBestScore(): เซฟคะแนนสูงสุดลง LocalStorage
 */
export default class ShooterScene extends Phaser.Scene {
  player!: Phaser.Types.Physics.Arcade.SpriteWithDynamicBody;
  cursors!: Phaser.Types.Input.Keyboard.CursorKeys;
  bullets!: Phaser.Physics.Arcade.Group;
  enemies!: Phaser.Physics.Arcade.Group;
  lastShot = 0;
  score = 0;

  constructor() {
    super("shooter");
  }

  create() {
    const w = this.scale.width;
    const h = this.scale.height;

    this.add.rectangle(0, 0, w, h, 0x06070a).setOrigin(0);

    this.player = this.physics.add
      .sprite(w / 2, h - 40, "player")
      .setCollideWorldBounds(true);

    this.cursors = this.input.keyboard!.createCursorKeys();

    this.bullets = this.physics.add.group({ defaultKey: "bullet", maxSize: 40 });
    this.enemies = this.physics.add.group({ defaultKey: "enemy", maxSize: 30 });

    // สปอว์นศัตรู
    this.time.addEvent({
      delay: 700,
      loop: true,
      callback: () => {
        const x = Phaser.Math.Between(16, w - 16);
        const e = this.enemies.get(x, 0, "enemy") as Phaser.Physics.Arcade.Image;
        if (!e) return;
        e.setActive(true).setVisible(true).setVelocity(0, Phaser.Math.Between(80, 160));
      },
    });

    // ชน: กระสุน ↔ ศัตรู
    this.physics.add.overlap(this.bullets, this.enemies, (_b: any, e: any) => {
      e.disableBody(true, true);
      this.score += 10;
      this.events.emit("score", this.score); // ส่งคะแนนให้ React HUD
    });

    // ชน: ผู้เล่น ↔ ศัตรู
    this.physics.add.overlap(this.player, this.enemies, (_p: any, e: any) => {
      e.disableBody(true, true);
      this.saveBestScore(this.score);
      this.scene.restart();
    });
  }

  update() {
    const speed = 260;
    this.player.setVelocityX(0);

    if (this.cursors.left?.isDown) this.player.setVelocityX(-speed);
    else if (this.cursors.right?.isDown) this.player.setVelocityX(speed);

    if (this.cursors.space?.isDown) this.fire();

    // รีไซเคิลของที่หลุดจอ
    this.bullets.children.iterate((c: any) => {
      if (c.active && c.y < -16) c.setActive(false).setVisible(false);
    });
    this.enemies.children.iterate((c: any) => {
      if (c.active && c.y > this.scale.height + 40) c.setActive(false).setVisible(false);
    });
  }

  fire() {
    const now = performance.now();
    if (now - this.lastShot < 160) return; // คูลดาวน์ยิง
    this.lastShot = now;

    const b = this.bullets.get(this.player.x, this.player.y - 20, "bullet") as Phaser.Physics.Arcade.Image;
    if (!b) return;
    b.setActive(true).setVisible(true).setVelocity(0, -420);
  }

  saveBestScore(score: number) {
    const key = "ua_best_score";
    const prev = Number(localStorage.getItem(key) || 0);
    if (score > prev) localStorage.setItem(key, String(score));
  }
}
