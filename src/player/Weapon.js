import { RIFLE_CONFIG } from "../config/constants";

export class Weapon {
    constructor(scene, player) {
        this.scene = scene;
        this.player = player;
        
        this.maxAmmo = RIFLE_CONFIG.magazineSize;
        this.currentAmmo = RIFLE_CONFIG.magazineSize;

        this.offsetX = RIFLE_CONFIG.rifleOffsetX;
        this.offsetY = RIFLE_CONFIG.rifleOffsetY;
    }

    hasAmmo() {
        return this.currentAmmo > 0;
    }

    fire(isFacingLeft) {
        if (!this.hasAmmo()) return;

        this.currentAmmo -= 1;
        console.log(`Ammo: ${this.currentAmmo} / ${this.maxAmmo}`);

        const spawnX = isFacingLeft ? this.player.x - this.offsetX : this.player.x + this.offsetX;
        const spawnY = this.player.y + this.offsetY;

        const bullet = this.scene.bullets.get();
        
        if (bullet) {
            bullet.enableBody(true, spawnX, spawnY, true, true);
            bullet.body.velocity.x = isFacingLeft ? -RIFLE_CONFIG.bulletVelocity : RIFLE_CONFIG.bulletVelocity; //1600
            bullet.setFlipX(isFacingLeft);
        }
    }

    reload() {
        this.currentAmmo = this.maxAmmo;
        console.log("Fully reloaded");
    }
}