import { State } from '../../statemachine/State.js';

export class PlayerMeleeState extends State {
    enter(scene, player) {
        player.setVelocityX(0);
        
        player.anims.play('melee', true);

        player.meleeHitbox.body.enable = true;

        player.once('animationcomplete-melee', () => {
            player.meleeHitbox.body.enable = false;
            this.stateMachine.transition('idle');
        });
    }

    execute(scene, player) {
    }
}