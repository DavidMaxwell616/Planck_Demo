import SplashScene from "./js/SplashScene.js";
import GameScene from "./js/GameScene.js";

new Phaser.Game({
    type: Phaser.AUTO,
    scale: {
        mode: Phaser.Scale.FIT,
        autoCenter: Phaser.Scale.CENTER_BOTH,
        parent: "thegame",
        width: 1200,
        height: 800
    },
    backgroundColor: "#090b10",
    scene: [SplashScene, GameScene]
});
