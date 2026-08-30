import { beforeEach, describe, expect, it } from "vitest";
import { InMemmoryCheckInsRepository } from "@/repositories/in-memory/inMemoryCheckInsRepository.js";
import { GetUserMetricsUseCase } from "@/use-cases/get-user-metrics.js";


describe("Get User Metrics Use Case", () => {
    let checkInsRepository: InMemmoryCheckInsRepository
    let sut: GetUserMetricsUseCase

    beforeEach(() => {
        checkInsRepository = new InMemmoryCheckInsRepository()
        sut = new GetUserMetricsUseCase(checkInsRepository)

    })

    it("should be able get check-ins count from Metrics", async () => {

        await checkInsRepository.create({
            gym_id: 'gym-01',
            user_id: 'user-01',
        })

        await checkInsRepository.create({
            gym_id: 'gym-02',
            user_id: 'user-01',
        })

        const { checkInsCount } = await sut.execute({
            userId: 'user-01',
        })

        expect(checkInsCount).toEqual(2)
    })
})