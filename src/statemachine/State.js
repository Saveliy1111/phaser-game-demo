export class State {
    constructor() {
        this.stateMachine = null;
    }
    // Извиква се веднъж при влизане в състоянието
    enter(scene, player) {}
    // Извиква се 60 пъти в секунда (в update цикъла)
    execute(scene, player) {}
    // Извиква се веднъж при излизане от състоянието
    exit(scene, player) {}
}