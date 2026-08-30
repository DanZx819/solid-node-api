
import { PrismaCheckInsRepository } from "@/repositories/prisma/prisma-check-ins-repository.js";
import { CheckInUseCase } from "../CheckInUseCase.js";
import { PrismaGymsRepository } from "@/repositories/prisma/prisma-gyms-repository.js";

export function makeCheckInUseCase() {
    const gymsRepository = new PrismaGymsRepository();
    const checkInsRepository = new PrismaCheckInsRepository();
    const useCase = new CheckInUseCase(checkInsRepository, gymsRepository);

    return useCase;
}