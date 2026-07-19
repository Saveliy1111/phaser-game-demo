import { State } from '../../statemachine/State.js';

export class ZombieDeadState extends State {
    enter(scene, zombie) {
        zombie.setVelocity(0, 0);
        zombie.anims.play('z_dead', true);

        zombie.body.enable = false;

        zombie.once('animationcomplete-z_dead', () => {
            scene.tweens.add({
                targets: zombie,
                alpha: 0,
                duration: 2000,
                delay: 1500,
                onComplete: () => {
                    zombie.destroy();
                }
            });
        });
    }

    execute(scene, zombie) {
    }
}