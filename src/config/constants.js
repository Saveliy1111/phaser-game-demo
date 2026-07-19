export const GAME_CONFIG = {
    worldWidth: 3000,
    worldHeight: 324,
    zombieSpawnCount: 10,
    gravityY: 500,
    knockBackDistance: 150,
    knockBackSpeed: -200,
    collideableEnemies: false //true
};

export const PLAYER_CONFIG = {
    maxHealth: 10,
    hitboxWidth: 40,
    hitboxHeight: 80,
    hitboxOffsetX: 44,
    hitboxOffsetY: 48,
    meleeHitBoxWidth: 25,
    meleeHitBoxHeight: 30,
    jumpVelocityY: -390,
    walkJumpVelocityX: 80, //250
    runJumpVelocityX: 175, //500
    runVelocity: 180,
    walkVelocity: 85
};

export const ZOMBIE_CONFIG = {
    health: 3,
    speed: 125,
    patrolSpeed: 55,
    detectionRange: 170,
    attackRange: 42,
    hitboxWidth: 40,
    hitboxHeight: 70,
    hitboxOffsetX: 28,
    hitboxOffsetY: 26,
};

export const RIFLE_CONFIG = {
    magazineSize: 20,
    rifleOffsetX: 45,
    rifleOffsetY: 15,
    bulletVelocity: 800, //3000
}

export const GROUND_CONFIG = {
    xPosition: 1500,
    yPosition: 305,
    width: 3000,
    height: 40
}

