import { PLAYER_CONFIG } from '../../config/constants.js';
import { State } from '../../statemachine/State.js';

export class JumpState extends State {
    enter(scene, player) {
        player.setVelocityY(PLAYER_CONFIG.jumpVelocityY);
        player.anims.play('jump', true);
    }

    execute(scene, player) {
        const keys = scene.keys;

        const speed = keys.run.isDown ? PLAYER_CONFIG.runJumpVelocityX : PLAYER_CONFIG.walkJumpVelocityX;
        if (keys.left.isDown) {
            player.setVelocityX(-speed);
            player.setFlipX(true);
        } else if (keys.right.isDown) {
            player.setVelocityX(speed);
            player.setFlipX(false);
        } else {
            player.setVelocityX(0);
        }

        if (player.body.blocked.down) {
            if (keys.left.isDown || keys.right.isDown) {
                this.stateMachine.transition(keys.run.isDown ? 'run' : 'walk');
            } else {
                this.stateMachine.transition('idle');
            }
        }
    }
}