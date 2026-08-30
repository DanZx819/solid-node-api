export class MaxDistanceError extends Error{
    constructor(){
        super("Voce deve estar num raio de 100 metros da academia para fazer o check-in")
    }
}