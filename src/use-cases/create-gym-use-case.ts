import type { Gym } from "@/generated/prisma/client.js";
import type { GymsRepository } from "@/repositories/gymsRepository.js";
import { randomUUID } from "node:crypto";

interface createGymUseCaseRequest {
    title: string,
    description?: string | null,
    phone: string | null,
    latitude: number,
    longitude: number
}

interface createGymUseCaseResponse {
    gym: Gym
}


export class createGymUseCase {
    constructor(private gymRepository: GymsRepository) { }

    async execute(
        {
            title,
            description,
            phone,
            latitude,
            longitude
        }: createGymUseCaseRequest): Promise<createGymUseCaseResponse> {
        const gym = await this.gymRepository.create({
            id: randomUUID(),
            title,
            description,
            phone,
            latitude,
            longitude

        })

        return { gym }
    }
}