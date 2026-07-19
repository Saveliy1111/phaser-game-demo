import Phaser from 'phaser';
import { State } from '../../statemachine/State.js';

export class IdleState extends State {
    enter(scene, player) {
        player.setVelocityX(0);
        player.anims.play('idle', true);
    }

    execute(scene, player) {
        const keys = scene.keys;
        
        if (keys.left.isDown || keys.right.isDown) {
            this.stateMachine.transition(keys.run.isDown ? 'run' : 'walk');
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