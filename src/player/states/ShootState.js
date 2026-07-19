import { State } from '../../statemachine/State.js';

export class ShootState extends State {
    enter(scene, player) {
        player.setVelocityX(0);
        player.anims.play('shoot', true);
        
        const isFacingLeft = scene.input.activePointer.worldX < player.x;
        player.setFlipX(isFacingLeft);

        player.weapon.fire(isFacingLeft);

        player.once('animationcomplete-shoot', () => {
            this.stateMachine.transition('idle');
        });
    }

    execute(scene, player) {
    }
}