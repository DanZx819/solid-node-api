export class TimeErrorCheckIn extends Error{
    constructor(){
        super("O check-in so pode ser validado ate 20 minutos apos criado")
    }
}