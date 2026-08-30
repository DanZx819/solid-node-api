import { beforeEach, describe, expect, it } from "vitest";
import { FetchUserCheckInsUseCase } from "@/use-cases/fetch-user-checkin.js";
import { InMemmoryCheckInsRepository } from "@/repositories/in-memory/inMemoryCheckInsRepository.js";


describe("Fetch history checkIns", () => {
    let checkInsRepository: InMemmoryCheckInsRepository
    let sut: FetchUserCheckInsUseCase

    beforeEach(() => {
        checkInsRepository = new InMemmoryCheckInsRepository()
        sut = new FetchUserCheckInsUseCase(checkInsRepository)

    })

    it("should be able to fetch check-ins", async () => {

        await checkInsRepository.create({
            gym_id: 'gym-01',
            user_id: 'user-01',
        })

        await checkInsRepository.create({
            gym_id: 'gym-02',
            user_id: 'user-01',
        })

        const { checkIns } = await sut.execute({
            userId: 'user-01',
            page: 1,
        })

        expect(checkIns).toHaveLength(2)

        expect(checkIns).toEqual([
            expect.objectContaining({ gym_id: 'gym-01' }),
            expect.objectContaining({ gym_id: 'gym-02' }),
        ])
    })

    it("should be able to fetch paginated check-ins", async () => {

        for (let i = 1; i <= 22; i++) {
            await checkInsRepository.create({
                gym_id: `gym-${i}`,
                user_id: 'user-01',
            })
        }



        const { checkIns } = await sut.execute({
            userId: 'user-01',
            page: 2,
        })

        expect(checkIns).toHaveLength(2)

        expect(checkIns).toEqual([
            expect.objectContaining({ gym_id: 'gym-21' }),
            expect.objectContaining({ gym_id: 'gym-22' }),
        ])
    })
})