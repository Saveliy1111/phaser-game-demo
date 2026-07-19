import Phaser from 'phaser';
import { GameScene } from './scenes/GameScene.js';

const config = {
    type: Phaser.AUTO,
    width: 576,
    height: 324,

    scale: {
        mode: Phaser.Scale.FIT,
        autoCenter: Phaser.Scale.CENTER_BOTH
    },
    pixelArt: true,

    physics: {
        default: 'arcade',
        arcade: {
            gravity: { y: 500 }, 
            debug: false
        }
    },
    scene: [ GameScene ] 
};

const game = new Phaser.Game(config);