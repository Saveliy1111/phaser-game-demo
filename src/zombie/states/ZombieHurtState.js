import { State } from '../../statemachine/State.js';

export class ZombieHurtState extends State {
    enter(scene, zombie) {
        zombie.setVelocityX(0); 
    
        const knockbackDirection = zombie.flipX ? 70 : -70;
        zombie.setVelocityX(knockbackDirection);

        zombie.anims.play('z_hurt', true);

        zombie.once('animationcomplete-z_hurt', () => {
            if (zombie.health > 0) {
                this.stateMachine.transition('chase');
            }
        });
    }

    execute(scene, zombie) {
    }
}