import Phaser from 'phaser';
import { State } from '../../statemachine/State.js';
import { PLAYER_CONFIG } from '../../config/constants.js';

export class RunState extends State {
    enter(scene, player) {
        player.anims.play('run', true);
    }

    execute(scene, player) {
        const keys = scene.keys;

        if (keys.left.isDown) {
            player.setVelocityX(-PLAYER_CONFIG.runVelocity);
            player.setFlipX(true);
        } else if (keys.right.isDown) {
            player.setVelocityX(PLAYER_CONFIG.runVelocity);
            player.setFlipX(false);
        } else {
            this.stateMachine.transition('idle');
            return;
        }

        if (!keys.run.isDown) {
            this.stateMachine.transition('walk');
        } 
        else if (keys.jump.isDown && player.body.blocked.down) {
            this.stateMachine.transition('jump');
        } 
        else if (scene.input.activePointer.isDown && player.body.blocked.down) {
            if (player.weapon.hasAmmo()) {
                this.stateMachine.transition('shoot');
            } else {
                this.stateMachine.transition('reload');
            }
        } 
        else if (Phaser.Input.Keyboard.JustDown(keys.reload) && player.body.blocked.down) {
            if (player.weapon.currentAmmo < player.weapon.maxAmmo) {
                this.stateMachine.transition('reload');
            }
        }
        if (Phaser.Input.Keyboard.JustDown(scene.keys.melee)) {
            this.stateMachine.transition('melee');
            return;
        }
    }
}