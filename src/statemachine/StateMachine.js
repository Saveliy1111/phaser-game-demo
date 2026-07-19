export class StateMachine {
    constructor(initialState, possibleStates, stateArgs) {
        this.initialState = initialState;
        this.possibleStates = possibleStates;
        this.stateArgs = stateArgs;
        this.currentState = null;

        // Подаваме референция към този мениджър на всяко състояние
        for (const state of Object.values(this.possibleStates)) {
            state.stateMachine = this;
        }
    }

    step() {
        // Инициализация при първото завъртане
        if (this.currentState === null) {
            this.currentState = this.initialState;
            this.possibleStates[this.currentState].enter(...this.stateArgs);
        }
        // Изпълняваме логиката на текущото състояние
        this.possibleStates[this.currentState].execute(...this.stateArgs);
    }

    transition(newState) {
        // Излизаме от старото състояние
        this.possibleStates[this.currentState].exit(...this.stateArgs);
        // Сменяме текущото състояние
        this.currentState = newState;
        // Влизаме в новото състояние
        this.possibleStates[this.currentState].enter(...this.stateArgs);
    }
}