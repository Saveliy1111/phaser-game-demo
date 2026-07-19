import { State } from '../../statemachine/State.js';
import Phaser from 'phaser';

export class ZombiePatrolState extends State {
    enter(scene, zombie) {
        zombie.anims.play('z_walk', true);
       const direction = Math.random() < 0.5 ? 1 : -1;
        
        zombie.setVelocityX(zombie.patrolSpeed * direction);
        
        zombie.setFlipX(direction === -1);
    }

    execute(scene, zombie) {
        const distance = Phaser.Math.Distance.Between(zombie.x, zombie.y, zombie.player.x, zombie.player.y);
        
        if (distance <= zombie.detectionRange) {
            this.stateMachine.transition('chase');
            return;
        }

        if (zombie.body.blocked.right) {
            zombie.setVelocityX(-zombie.patrolSpeed);
            zombie.setFlipX(true);
        } else if (zombie.body.blocked.left) {
            zombie.setVelocityX(zombie.patrolSpeed);
            zombie.setFlipX(false);
        }
    }
}