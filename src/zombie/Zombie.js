import Phaser from 'phaser';
import { StateMachine } from '../statemachine/StateMachine.js';

import { ZombiePatrolState } from './states/ZombiePatrolState.js';
import { ZombieChaseState } from './states/ZombieChaseState.js';
import { ZombieAttackState } from './states/ZombieAttackState.js';
import { ZombieHurtState } from './states/ZombieHurtState.js';
import { ZombieDeadState } from './states/ZombieDeadState.js';
import { GAME_CONFIG, ZOMBIE_CONFIG } from '../config/constants.js';

export class Zombie extends Phaser.Physics.Arcade.Sprite {
    constructor(scene, x, y, player) {
        super(scene, x, y, 'zombie_idle');
        
        scene.add.existing(this);
        scene.physics.add.existing(this);

        this.player = player;

        this.setupPhysics();
        this.setupProperties();
        this.setupStateMachine(scene);
    }

    setupPhysics() {
        this.setCollideWorldBounds(true);
        this.setGravityY(GAME_CONFIG.gravityY);
        this.body.setSize(ZOMBIE_CONFIG.hitboxWidth, ZOMBIE_CONFIG.hitboxHeight);
        this.body.setOffset(ZOMBIE_CONFIG.hitboxOffsetX, ZOMBIE_CONFIG.hitboxOffsetY);
    }

    setupProperties() {
        this.speed = ZOMBIE_CONFIG.speed;
        this.patrolSpeed = ZOMBIE_CONFIG.patrolSpeed;
        this.detectionRange = ZOMBIE_CONFIG.detectionRange;
        this.attackRange = ZOMBIE_CONFIG.attackRange;
        this.health = ZOMBIE_CONFIG.health;
    }

    setupStateMachine(scene) {
        this.stateMachine = new StateMachine('patrol', {
            patrol: new ZombiePatrolState(),
            chase: new ZombieChaseState(),
            attack: new ZombieAttackState(),
            hurt: new ZombieHurtState(),
            dead: new ZombieDeadState()
        }, [scene, this]);
    }

    update() {
        this.stateMachine.step();
    }
    
    takeDamage(amount) {
        this.health -= amount;
        if (this.health <= 0) {
        
            this.stateMachine.transition('dead');
        } else {
            this.stateMachine.transition('hurt');
        }
    }
}