import type { UsersRepository } from "@/repositories/users-repository.js";
import { InvalidCredentialsError } from "@/http/errors/invalidCredentialsErrors.js";
import { compare } from "bcryptjs";
import type { User } from "@/generated/prisma/client.js";

interface AuthUseCaseRequest {
    email: string,
    password: string,
}

interface AuthUseCaseResponse {
    user: User
};

export class AuthUseCase {
    constructor(private usersRepository: UsersRepository) { }

    async execute({ email, password }: AuthUseCaseRequest): Promise<AuthUseCaseResponse> {
        //Buscar o user no banco pelo email
        //Comparar se a senha  salva no banco (Hash) bate com a senha enviada

        const user = await this.usersRepository.findByEmail(email);

        if (!user) {
            throw new InvalidCredentialsError()
        }

        const isPasswordValid = await compare(password, user.password_hash);

        if(!isPasswordValid){
            throw new InvalidCredentialsError()
        }

        return {
            user
        }
    }
}