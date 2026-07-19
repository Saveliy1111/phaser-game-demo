import { State } from '../../statemachine/State.js';
import Phaser from 'phaser';

export class ZombieAttackState extends State {
    enter(scene, zombie) {
        zombie.setVelocityX(0); 
        zombie.anims.play('z_attack', true);

        zombie.once('animationcomplete-z_attack', () => {
            const distance = Phaser.Math.Distance.Between(zombie.x, zombie.y, zombie.player.x, zombie.player.y);
            
            if (distance <= zombie.attackRange) {
                this.stateMachine.transition('attack'); 
            } else {
                this.stateMachine.transition('chase');
            }
        });
    }

    execute(scene, zombie) {
    }
}