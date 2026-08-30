import { PrismaUsersRepository } from "@/repositories/prisma/prisma-users-repository.js";
import { AuthUseCase } from "../AuthUseCase.js";

export function makeAuthenticateUseCase() {
    const usersRepository = new PrismaUsersRepository();
    const authenticateUseCase = new AuthUseCase(usersRepository);

    return authenticateUseCase;
}