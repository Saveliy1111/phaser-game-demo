import Phaser from 'phaser';
import { Player } from '../player/Player.js';
import { Zombie } from '../zombie/Zombie.js'
import { GAME_CONFIG, GROUND_CONFIG } from '../config/constants.js';

export class GameScene extends Phaser.Scene {
    constructor() {
        super('GameScene'); 
    }

    preload() {
        this.loadAssets();
    }

    create() {
        this.setupEnvironment();
        this.createAnimations();
        this.createGameObjects();
        this.setupCamera();
    }

    update() {
        this.player.update();
        
        const cam = this.cameras.main;
        this.updateParallax(cam);
        this.cleanupBullets(cam);
    }

  
    loadAssets() {
        this.load.spritesheet('soldier_idle', 'assets/soldier/Idle.png', { frameWidth: 128, frameHeight: 128 });
        this.load.spritesheet('soldier_walk', 'assets/soldier/Walk.png', { frameWidth: 128, frameHeight: 128 });
        this.load.spritesheet('soldier_run', 'assets/soldier/Run.png', { frameWidth: 128, frameHeight: 128 });
        this.load.spritesheet('soldier_shoot', 'assets/soldier/Shot_2.png', { frameWidth: 128, frameHeight: 128 });
        this.load.spritesheet('soldier_reload', 'assets/soldier/Recharge.png', { frameWidth: 128, frameHeight: 128 });
        this.load.spritesheet('soldier_hurt', 'assets/soldier/Hurt.png', { frameWidth: 128, frameHeight: 128 });
        this.load.spritesheet('soldier_dead', 'assets/soldier/Dead.png', { frameWidth: 128, frameHeight: 128 });
        this.load.spritesheet('soldier_melee', 'assets/soldier/Attack.png', { frameWidth: 128, frameHeight: 128 });
        this.load.image('bullet', 'assets/soldier/Bullet.png');

        this.load.spritesheet('zombie_idle', 'assets/zombies/zombie01/Idle.png', { frameWidth: 96, frameHeight: 96 });
        this.load.spritesheet('zombie_walk', 'assets/zombies/zombie01/Walk.png', { frameWidth: 96, frameHeight: 96 });
        this.load.spritesheet('zombie_run', 'assets/zombies/zombie01/Run.png', { frameWidth: 96, frameHeight: 96 });
        this.load.spritesheet('zombie_attack', 'assets/zombies/zombie01/Attack_1.png', { frameWidth: 96, frameHeight: 96 });
        this.load.spritesheet('zombie_hurt', 'assets/zombies/zombie01/Hurt.png', { frameWidth: 96, frameHeight: 96 });
        this.load.spritesheet('zombie_dead', 'assets/zombies/zombie01/Dead.png', { frameWidth: 96, frameHeight: 96 });

        this.load.image('bg1', 'assets/background/Sky.png');
        this.load.image('bg2', 'assets/background/Horizon.png');
        this.load.image('bg3', 'assets/background/Mountain.png');
        this.load.image('bg4', 'assets/background/Road.png');
    }

    setupEnvironment() {
        this.physics.world.setBounds(0, 0, GAME_CONFIG.worldWidth, GAME_CONFIG.worldHeight);

        this.bg1 = this.add.tileSprite(0, 0, 576, 324, 'bg1').setOrigin(0, 0).setScrollFactor(0);
        this.bg2 = this.add.tileSprite(0, 0, 576, 324, 'bg2').setOrigin(0, 0).setScrollFactor(0);
        this.bg3 = this.add.tileSprite(0, 0, 576, 324, 'bg3').setOrigin(0, 0).setScrollFactor(0);
        this.bg4 = this.add.tileSprite(0, 0, 576, 324, 'bg4').setOrigin(0, 0).setScrollFactor(0);

        this.ground = this.add.rectangle(GROUND_CONFIG.xPosition, GROUND_CONFIG.yPosition, GROUND_CONFIG.width, GROUND_CONFIG.height);
        this.physics.add.existing(this.ground, true);

        this.invisibleWalls = this.physics.add.staticGroup();
        const leftWall = this.add.rectangle(-10, 162, 20, 324);
        const rightWall = this.add.rectangle(3010, 162, 20, 324);
        this.invisibleWalls.add(leftWall);
        this.invisibleWalls.add(rightWall);
    }

    createAnimations() {
        this.anims.create({ key: 'idle',
             frames: this.anims.generateFrameNumbers('soldier_idle', { start: 0, end: 6 }), frameRate: 6, repeat: -1 });
        this.anims.create({ key: 'walk', 
            frames: this.anims.generateFrameNumbers('soldier_walk', { start: 0, end: 6 }), frameRate: 10, repeat: -1 });
        this.anims.create({ key: 'run',
             frames: this.anims.generateFrameNumbers('soldier_run', { start: 0, end: 7 }), frameRate: 15, repeat: -1 });
        this.anims.create({ key: 'shoot',
             frames: this.anims.generateFrameNumbers('soldier_shoot', { start: 0, end: 3 }), frameRate: 15, repeat: 0 });
        this.anims.create({ key: 'reload',
             frames: this.anims.generateFrameNumbers('soldier_reload', { start: 0, end: 12 }), frameRate: 12, repeat: 0 });
        this.anims.create({ key: 'jump',
             frames: [ { key: 'soldier_run', frame: 7 } ], frameRate: 1, repeat: -1 });
        this.anims.create({ key: 'hurt',
             frames: this.anims.generateFrameNumbers('soldier_hurt', { start: 0, end: 2 }), frameRate: 10, repeat: 0 });
        this.anims.create({ key: 'dead',
             frames: this.anims.generateFrameNumbers('soldier_dead', { start: 0, end: 3 }), frameRate: 8, repeat: 0 });
        this.anims.create({ key: 'melee',
             frames: this.anims.generateFrameNumbers('soldier_melee', { start: 0, end: 2 }), frameRate: 15, repeat: 0 });

        
        this.anims.create({ key: 'z_idle',
             frames: this.anims.generateFrameNumbers('zombie_idle', { start: 0, end: 7 }), frameRate: 8, repeat: -1 });
        this.anims.create({ key: 'z_walk',
             frames: this.anims.generateFrameNumbers('zombie_walk', { start: 0, end: 7 }), frameRate: 8, repeat: -1 });
        this.anims.create({ key: 'z_run',
             frames: this.anims.generateFrameNumbers('zombie_run', { start: 0, end: 6 }), frameRate: 12, repeat: -1 });
        this.anims.create({ key: 'z_attack',
             frames: this.anims.generateFrameNumbers('zombie_attack', { start: 0, end: 4 }), frameRate: 15, repeat: 0 });
        this.anims.create({ key: 'z_hurt',
             frames: this.anims.generateFrameNumbers('zombie_hurt', { start: 0, end: 2 }), frameRate: 10, repeat: 0 });
        this.anims.create({ key: 'z_dead',
             frames: this.anims.generateFrameNumbers('zombie_dead', { start: 0, end: 4 }), frameRate: 8, repeat: 0 });
    }

    createGameObjects() {
        this.keys = this.input.keyboard.addKeys({
            left: Phaser.Input.Keyboard.KeyCodes.A,
            right: Phaser.Input.Keyboard.KeyCodes.D,
            jump: Phaser.Input.Keyboard.KeyCodes.SPACE,
            run: Phaser.Input.Keyboard.KeyCodes.SHIFT,
            reload: Phaser.Input.Keyboard.KeyCodes.R,
            melee: Phaser.Input.Keyboard.KeyCodes.F
        });

        this.bullets = this.physics.add.group({ 
            defaultKey: 'bullet', 
            maxSize: 30, 
            allowGravity: false 
        });

        this.player = new Player(this, 100, 200);
        this.physics.add.collider(this.player, this.invisibleWalls);
        this.physics.add.collider(this.player, this.ground);


        this.zombies = this.physics.add.group({
            runChildUpdate: true
        });

       for (let i = 0; i < GAME_CONFIG.zombieSpawnCount; i++) {
            const randomX = Phaser.Math.Between(1200, 2900);
            
            const zombie = new Zombie(this, randomX, 200, this.player);
            this.zombies.add(zombie);
        }

        
        this.physics.add.collider(this.zombies, this.ground);
        this.physics.add.collider(this.zombies, this.invisibleWalls);
        
        if(GAME_CONFIG.collideableEnemies) {
            this.physics.add.collider(this.zombies, this.player);
        }

        this.physics.add.overlap(this.bullets, this.zombies, this.handleBulletHit, null, this);
        this.physics.add.overlap(this.player, this.zombies, this.handlePlayerHit, null, this);
        this.physics.add.overlap(this.player.meleeHitbox, this.zombies, this.handleMeleeHit, null, this);
    }

    setupCamera() {
        const cam = this.cameras.main;
        cam.setBounds(0, 0, 3000, 324);
        cam.startFollow(this.player, true, 1, 1);
        cam.setFollowOffset(0, 50); 
        cam.setRoundPixels(true);
        cam.setDeadzone(150, 100);
    }

    updateParallax(cam) {
        this.bg1.tilePositionX = Math.round(cam.scrollX * 0.1);
        this.bg2.tilePositionX = Math.round(cam.scrollX * 0.3);
        this.bg3.tilePositionX = Math.round(cam.scrollX * 0.6);
        this.bg4.tilePositionX = Math.round(cam.scrollX * 0.9);
    }

    cleanupBullets(cam) {
        this.bullets.getChildren().forEach((bullet) => {
            if (bullet.active && (bullet.x < cam.scrollX || bullet.x > cam.scrollX + 576)) {
                bullet.setActive(false).setVisible(false);
                bullet.body.stop();
            }
        });
    }

    handleBulletHit(bullet, zombie) {
        bullet.setActive(false).setVisible(false);
        bullet.body.stop();
        bullet.body.enable = false;

        if (zombie.health > 0) {
            zombie.takeDamage(1);
        }
    }

    handlePlayerHit(player, zombie) {
        if (zombie.health > 0) {
            player.takeDamage(1);
        }
    }

    handleMeleeHit(hitbox, zombie) {
        if (zombie.health > 0) {
            zombie.takeDamage(2);
            
            hitbox.body.enable = false; 
        }
    }
}