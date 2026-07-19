import { State } from '../../statemachine/State.js';
import Phaser from 'phaser';

export class ZombieChaseState extends State {
    enter(scene, zombie) {
        zombie.anims.play('z_run', true);
    }

    execute(scene, zombie) {
        const distance = Phaser.Math.Distance.Between(zombie.x, zombie.y, zombie.player.x, zombie.player.y);

        if (distance > zombie.detectionRange) {
            this.stateMachine.transition('patrol');
            return;
        }

        if (distance <= zombie.attackRange) {
            this.stateMachine.transition('attack');
            return;
        }

        if (zombie.player.x < zombie.x) {
            zombie.setVelocityX(-zombie.speed);
            zombie.setFlipX(true);
        } else {
            zombie.setVelocityX(zombie.speed);
            zombie.setFlipX(false);
        }

        if ((zombie.body.blocked.left || zombie.body.blocked.right) && zombie.body.blocked.down) {
            zombie.setVelocityY(-350);
        }
    }
}