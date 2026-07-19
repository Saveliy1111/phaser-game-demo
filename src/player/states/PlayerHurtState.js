import { State } from '../../statemachine/State.js';

export class PlayerHurtState extends State {
    enter(scene, player) {
        player.isInvincible = true;
        
        player.anims.play('hurt', true);

        const knockbackX = player.flipX ? 150 : -150;
        player.setVelocity(knockbackX, -200);

        player.setAlpha(0.65);

        player.once('animationcomplete-hurt', () => {
            if (player.health > 0) {
                this.stateMachine.transition('idle');
            }
        });

        scene.time.delayedCall(1500, () => {
            player.isInvincible = false;
            player.setAlpha(1);
        });
    }

    execute(scene, player) {
    }
}