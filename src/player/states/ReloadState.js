import { State } from '../../statemachine/State.js';

export class ReloadState extends State {
    enter(scene, player) {
        player.setVelocityX(0);
        player.anims.play('reload', true);

        player.once('animationcomplete-reload', () => {
            player.weapon.reload();
            this.stateMachine.transition('idle');
        });
    }

    execute(scene, player) {
    }
}