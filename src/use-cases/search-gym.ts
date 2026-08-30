import type { Gym } from "@/generated/prisma/client.js";
import type { GymsRepository } from "@/repositories/gymsRepository.js";

interface searchGymUseCaseRequest {
    query: string,
    page: number
}

interface searchGymUseCaseResponse {
    gyms: Gym[]
}


export class SearchGymsUseCase {
    constructor(private gymRepository: GymsRepository) { }

    async execute(
        {
            query,
            page
        }: searchGymUseCaseRequest): Promise<searchGymUseCaseResponse> {

        const gyms = await this.gymRepository.searchMany(query, page)

        return { gyms }
    }
}