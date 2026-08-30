import { Prisma, type Gym } from "@/generated/prisma/client.js";
import type { FindManyNearbyParams, GymsRepository } from "../gymsRepository.js";
import type { GymCreateInput } from "@/generated/prisma/models.js";
import { randomUUID } from "node:crypto";
import { Decimal } from "@prisma/client/runtime/client";
import { getDistanceBetweenCoordinates } from "@/utils/getDistanceUserGym.js";

export class inMemmoryGymsRepository implements GymsRepository {



    public items: Gym[] = [];
    async create(data: GymCreateInput): Promise<Gym> {
        const gym: Gym = {
            id: data.id ?? randomUUID(),
            title: data.title,
            description: data.description ?? null,
            phone: data.phone ?? null,
            latitude: new Prisma.Decimal(data.latitude.toString()),
            longitude: new Prisma.Decimal(data.longitude.toString())

        };


        this.items.push(gym)

        return Promise.resolve(gym)
    }

    async searchMany(query: string, page: number): Promise<Gym[]> {
        return this.items.filter((item) => item.title.includes(query))
            .slice((page - 1) * 20, page * 20)
    }

    async findManyNearby(params: FindManyNearbyParams): Promise<Gym[]> {
        return this.items.filter(item => {
            const distance = getDistanceBetweenCoordinates(
                { latitude: params.latitude, longitude: params.longitude },
                { latitude: item.latitude.toNumber(), longitude: item.longitude.toNumber() }
            )
            return distance < 10;
        })
    }

    async findById(id: string): Promise<Gym | null> {
        const gym = this.items.find((item) => item.id === id) || null;
        return gym;
    }
}