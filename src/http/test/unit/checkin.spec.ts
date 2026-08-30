import { InMemmoryCheckInsRepository } from '@/repositories/in-memory/inMemoryCheckInsRepository.js';
import { expect, describe, it, beforeEach, vi, afterEach } from 'vitest';
import { CheckInUseCase } from '@/use-cases/CheckInUseCase.js';
import { inMemmoryGymsRepository } from '@/repositories/in-memory/inMemoryGymsRepository.js';
import { Decimal } from '@prisma/client/runtime/client';
import { OnSameDayError } from '../../errors/OnSameDayError.js';
import { MaxDistanceError } from '../../errors/maxDistanceError.js';


// Unit Test - Testes unitários
let checkInsRepository: InMemmoryCheckInsRepository;
let gymsRepository: inMemmoryGymsRepository;

let sut: CheckInUseCase;

describe('Check In Use Case', () => {
    beforeEach(async () => {
        checkInsRepository = new InMemmoryCheckInsRepository()
        gymsRepository = new inMemmoryGymsRepository()


        await gymsRepository.create({
            id: 'gym-01',
            title: 'JavaScript Gym',
            description: '',
            phone: '',
            latitude: -27.0610928,
            longitude: -49.6401091,
        })

        sut = new CheckInUseCase(checkInsRepository, gymsRepository)

        vi.useFakeTimers()
    })

    afterEach(() => {
        vi.useRealTimers()
    })

    it('should be able to check in', async () => {


        const { checkIn } = await sut.execute({
            gymId: "gym-01",
            userId: "user-01",
            userLatitude: -27.0610928,
            userLongitude: -49.6401091,
        })

        expect(checkIn.id).toEqual(expect.any(String))
    })

    //TDD -> Testando antes de de fazer a regra de negócio

    // Primeria etapa -> nesta fase, o desenvolvedor escreve um teste que deve falhar,
    //  ou seja, ele garante que o teste não passará sem implementar o código necessário
    // Segunda etapa -> Aqui, o desenvolvedor escreve a quantidade minima de 
    // código necessária para fazer o teste passar
    // Terceira Etapa -> O desenvolvedor refatora o código para melhorar a qualidade,
    // sem alterar o comportamento

    // Fluxo: Red -> Green -> Refactor

    it('should not be able to check in twice in the same day', async () => {

        vi.setSystemTime(new Date(2022, 0, 20, 8, 0, 0))

        await sut.execute({
            gymId: "gym-01",
            userId: "user-01",
            userLatitude: -27.0610928,
            userLongitude: -49.6401091
        })

        await expect(() => sut.execute({
            gymId: 'gym-01',
            userId: 'user-01',
            userLatitude: -27.0610928,
            userLongitude: -49.6401091
        })).rejects.toBeInstanceOf(OnSameDayError)
    })

    it('should be able to check in twice but in the different day', async () => {

        vi.setSystemTime(new Date(2022, 0, 20, 8, 0, 0))

        await sut.execute({
            gymId: "gym-01",
            userId: "user-01",
            userLatitude: -27.0610928,
            userLongitude: -49.6401091
        })

        vi.setSystemTime(new Date(2022, 0, 21, 8, 0, 0))

        const { checkIn } = await sut.execute({
            gymId: 'gym-01',
            userId: 'user-01',
            userLatitude: -27.0610928,
            userLongitude: -49.6401091
        })

        expect(checkIn.id).toEqual(expect.any(String))
    })


    it("shoud not be able to check in on distant gym", async () => {
        gymsRepository.items.push({
            id: 'gym-02',
            title: 'JavaScript Gym',
            description: '',
            phone: '',
            latitude: new Decimal(-21.0610928),
            longitude: new Decimal(-49.6401091),
        })

        await expect(() =>
            sut.execute({
                gymId: 'gym-02',
                userId: 'user-01',
                userLatitude: -25.2092052,
                userLongitude: -49.6401091
            })
        ).rejects.toBeInstanceOf(MaxDistanceError)


    })
})
