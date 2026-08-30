export class OnSameDayError extends Error{
    constructor(){
        super("O usuário já fez check-in hoje nesta academia")
    }
}