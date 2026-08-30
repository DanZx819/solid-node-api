import type { Gym } from "@/generated/prisma/client.js";
import type { GymsRepository } from "@/repositories/gymsRepository.js";

interface fetchNearbyGymUseCaseRequest {
    userLatitude: number
    userLongitude: number
}

interface fetchNearbyGymUseCaseResponse {
    gyms: Gym[]
}


export class FetchNearbyGymsUseCase {
    constructor(private gymRepository: GymsRepository) { }

    async execute(
        {
            userLatitude,
            userLongitude
        }: fetchNearbyGymUseCaseRequest): Promise<fetchNearbyGymUseCaseResponse> {

        const gyms = await this.gymRepository.findManyNearby({
            latitude: userLatitude,
            longitude: userLongitude
        })

        return { gyms }
    }
}