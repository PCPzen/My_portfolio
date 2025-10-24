import { useEffect, useRef } from "react";
import Phaser from "phaser";
import BootScene from "./scenes/BootScene";
import ShooterScene from "./scenes/ShooterScene";

/**
 * <PhaserGame/>:
 * - Mount: new Phaser.Game(config)
 * - Unmount: game.destroy(true) ป้องกัน memory leak
 */
export default function PhaserGame() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const config: Phaser.Types.Core.GameConfig = {
      type: Phaser.AUTO,
      parent: containerRef.current!,
      width: 800,
      height: 480,
      backgroundColor: "#0b0b0f",
      physics: { default: "arcade", arcade: { debug: false } },
      scene: [BootScene, ShooterScene],
    };

    const game = new Phaser.Game(config);
    return () => game.destroy(true);
  }, []);

  return (
    <div
      ref={containerRef}
      className="rounded-xl overflow-hidden border border-white/10"
      style={{ maxWidth: "100%" }}
    />
  );
}
