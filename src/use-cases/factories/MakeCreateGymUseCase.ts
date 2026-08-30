

import { PrismaGymsRepository } from "@/repositories/prisma/prisma-gyms-repository.js";
import { createGymUseCase } from "../create-gym-use-case.js";

export function makeCreateGymUseCase() {
    const gymsRepository = new PrismaGymsRepository();
    const useCase = new createGymUseCase(gymsRepository);

    return useCase;
}