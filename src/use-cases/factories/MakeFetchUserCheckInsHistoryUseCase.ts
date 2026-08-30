
import { PrismaCheckInsRepository } from "@/repositories/prisma/prisma-check-ins-repository.js";
import { FetchUserCheckInsUseCase } from "../fetch-user-checkin.js";

export function makeFetchUserCheckInsHistoryUseCas() {
    const checkInsRepository = new PrismaCheckInsRepository();
    const useCase = new FetchUserCheckInsUseCase(checkInsRepository);

    return useCase;
}