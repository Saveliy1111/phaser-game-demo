import { State } from '../../statemachine/State.js';

export class PlayerDeadState extends State {
    enter(scene, player) {
        player.setVelocity(0, 0);
        player.anims.play('dead', true);

        player.body.enable = false; 
        
        console.log("GAME OVER!");

        scene.time.delayedCall(3000, () => {
            scene.scene.restart();
        });
    }

    execute(scene, player) {
    }
}