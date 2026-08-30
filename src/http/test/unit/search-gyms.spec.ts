import { beforeEach, describe, expect, it } from "vitest";
import { FetchUserCheckInsUseCase } from "@/use-cases/fetch-user-checkin.js";
import { inMemmoryGymsRepository } from "@/repositories/in-memory/inMemoryGymsRepository.js";
import { SearchGymsUseCase } from "@/use-cases/search-gym.js";


describe("Search Gyms Use Case", () => {
    let gymsRepository: inMemmoryGymsRepository
    let sut: SearchGymsUseCase

    beforeEach(() => {
        gymsRepository = new inMemmoryGymsRepository()
        sut = new SearchGymsUseCase(gymsRepository)

    })

    it("should be able to search for gyms", async () => {

        await gymsRepository.create({
            title: "JavaScript Gym",
            description: null,
            phone: null,
            latitude: 0,
            longitude: 0,
        })

        await gymsRepository.create({
            title: "TypeScript Gym",
            description: null,
            phone: null,
            latitude: 0,
            longitude: 0,
        })

        const { gyms } = await sut.execute({
            query: 'TypeScript Gym',
            page: 1,
        })

        expect(gyms).toHaveLength(1)

        expect(gyms).toEqual([
            expect.objectContaining({ title: 'TypeScript Gym' }),
        ])
    })

    it("should be able to search paginated gyms", async () => {

        for (let i = 1; i <= 22; i++) {
            await gymsRepository.create({
                title: `JavaScript Gym ${i}`,
                description: null,
                phone: null,
                latitude: 0,
                longitude: 0,
            })
        }



        const { gyms } = await sut.execute({
            query: 'JavaScript Gym',
            page: 2,
        })

        expect(gyms).toHaveLength(2)

        expect(gyms).toEqual([
            expect.objectContaining({ title: 'JavaScript Gym 21' }),
            expect.objectContaining({ title: 'JavaScript Gym 22' }),
        ])
    })
})