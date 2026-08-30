import { InMemmoryCheckInsRepository } from '@/repositories/in-memory/inMemoryCheckInsRepository.js';
import { expect, describe, it, beforeEach, vi, afterEach } from 'vitest';
import { ValidateCheckInUseCase } from "@/use-cases/validate-checkin.js"
import { ResourceNotFoundError } from '../../errors/resourceNotFound.js';
import { TimeErrorCheckIn } from '../../errors/timeErrorCheckIn.js';

// Unit Test - Testes unitários
let checkInsRepository: InMemmoryCheckInsRepository;
let sut: ValidateCheckInUseCase;

describe('Validate Check In Use Case', () => {
    beforeEach(async () => {
        checkInsRepository = new InMemmoryCheckInsRepository()

        sut = new ValidateCheckInUseCase(checkInsRepository)

        vi.useFakeTimers()
    })

    afterEach(() => {
        vi.useRealTimers()
    })

    it('should be able to validate check-in', async () => {

        const createdcheckIn = await checkInsRepository.create({
            gym_id: 'gym-01',
            user_id: 'user-01'
        })

        const { checkIn } = await sut.execute({
            checkInId: createdcheckIn.id
        })

        expect(checkIn.validated_at).toEqual(expect.any(Date))
        expect(checkInsRepository.items[0].validated_at).toEqual(expect.any(Date))
    })

    it('should not be able to validate in inexistent check-in', async () => {
        await expect(() => 
            sut.execute({
                checkInId: 'inexist-id'
            })
        ).rejects.toBeInstanceOf(ResourceNotFoundError)

    })

    it('should not be able to validate the check-in after 20 minutes of its creation', async () => {
        vi.setSystemTime(new Date(2026, 0, 1, 13, 40));

        const createdcheckIn = await checkInsRepository.create({
            gym_id: 'gym-01',
            user_id: 'user-01'
        })

        const TWENTY_ONE_MINUTES_IN_MS = 1000 * 60 * 21

        vi.advanceTimersByTime(TWENTY_ONE_MINUTES_IN_MS)

        await expect(() =>  sut.execute({
            checkInId: createdcheckIn.id
        })).rejects.toBeInstanceOf(TimeErrorCheckIn)
    })
})
