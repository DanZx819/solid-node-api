import { PrismaUsersRepository } from "@/repositories/prisma/prisma-users-repository.js";

import { GetUserProfile } from "../GetUserProfileUseCase.js";

export function makeGetUserProfileUseCase() {
    const usersRepository = new PrismaUsersRepository();
    const useCase = new GetUserProfile(usersRepository);

    return useCase;
}