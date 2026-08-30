import { beforeEach, describe, expect, it } from "vitest";
import { inMemmoryGymsRepository } from "@/repositories/in-memory/inMemoryGymsRepository.js";
import { FetchNearbyGymsUseCase } from "@/use-cases/fetch-nearby-gyms.js";


describe("Fetch Nearby Gyms Use Case", () => {
    let gymsRepository: inMemmoryGymsRepository
    let sut: FetchNearbyGymsUseCase

    beforeEach(() => {
        gymsRepository = new inMemmoryGymsRepository()
        sut = new FetchNearbyGymsUseCase(gymsRepository)

    })

    it("should be able to fetch nearby gyms", async () => {

        await gymsRepository.create({
            title: "Near Gym",
            description: null,
            phone: null,
            latitude: -27.0610928,
            longitude: -49.6401091,
        })

        await gymsRepository.create({
            title: "Fear Gym",
            description: null,
            phone: null,
            latitude: -27.0610928,
            longitude: -49.5229501,
        })

        const { gyms } = await sut.execute({
            userLatitude: -27.0610928,
            userLongitude: -49.6401091,
        })

        expect(gyms).toHaveLength(1)

        expect(gyms).toEqual([
            expect.objectContaining({ title: 'Near Gym' }),
        ])
    })
})