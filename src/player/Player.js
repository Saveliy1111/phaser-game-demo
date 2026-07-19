import Phaser from 'phaser';
import { StateMachine } from '../statemachine/StateMachine.js';

import { PLAYER_CONFIG, GAME_CONFIG } from '../config/constants.js';

import { IdleState } from './states/IdleState.js';
import { WalkState } from './states/WalkState.js';
import { RunState } from './states/RunState.js';
import { JumpState } from './states/JumpState.js';
import { ShootState } from './states/ShootState.js';
import { ReloadState } from './states/ReloadState.js';
import { PlayerHurtState } from './states/PlayerHurtState.js';
import { PlayerDeadState } from './states/PlayerDeadState.js';
import { PlayerMeleeState } from './states/PlayerMeleeState.js';
import { Weapon } from './Weapon.js';

export class Player extends Phaser.Physics.Arcade.Sprite {
    constructor(scene, x, y) {
        super(scene, x, y, 'soldier_idle');
        
        scene.add.existing(this);
        scene.physics.add.existing(this);

        this.setupPhysics();
        this.setupProperties(scene);
        this.setupMeleeHitbox(scene);
        this.setupStateMachine(scene);
    }

    setupPhysics() {
        this.setCollideWorldBounds(true);
        this.body.setSize(PLAYER_CONFIG.hitboxWidth, PLAYER_CONFIG.hitboxHeight);
        this.body.setOffset(PLAYER_CONFIG.hitboxOffsetX, PLAYER_CONFIG.hitboxOffsetY);
        this.setGravityY(GAME_CONFIG.gravityY);
    }

    setupProperties(scene) {
        this.maxHealth = PLAYER_CONFIG.maxHealth;
        this.health = this.maxHealth;
        this.isInvincible = false;  
        this.weapon = new Weapon(scene, this);
    }

    setupMeleeHitbox(scene) {
        this.meleeHitbox = scene.add.rectangle(this.x, this.y, PLAYER_CONFIG.meleeHitBoxWidth, PLAYER_CONFIG.meleeHitBoxHeight);
        scene.physics.add.existing(this.meleeHitbox);
        
        this.meleeHitbox.body.enable = false;
        this.meleeHitbox.body.allowGravity = false;
    }

    setupStateMachine(scene) {
        this.stateMachine = new StateMachine('idle', {
            idle: new IdleState(),
            walk: new WalkState(),
            run: new RunState(),
            jump: new JumpState(),
            shoot: new ShootState(),
            reload: new ReloadState(),
            hurt: new PlayerHurtState(),
            dead: new PlayerDeadState(),
            melee: new PlayerMeleeState(),
        }, [scene, this]);
    }

    update() {
        this.stateMachine.step();

        const offset = this.flipX ? -40 : 40;
        this.meleeHitbox.x = this.x + offset;
        this.meleeHitbox.y = this.y;
    }

    takeDamage(amount) {
        if (this.health <= 0 || this.isInvincible) return;

        this.health -= amount;
        console.log(`Health: ${this.health} / ${this.maxHealth}`);

        if (this.health <= 0) {
            this.stateMachine.transition('dead');
        } else {
            this.stateMachine.transition('hurt');
        }
    }
}