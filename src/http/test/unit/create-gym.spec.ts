import { beforeEach, describe, expect, it } from 'vitest';

import { inMemmoryGymsRepository } from '@/repositories/in-memory/inMemoryGymsRepository.js';
import { createGymUseCase } from '@/use-cases/create-gym-use-case.js';

// Unit Test - Testes unitários

describe('Create Gym Use Case', () => {
    let gymsRepository: inMemmoryGymsRepository;
    let sut: createGymUseCase;

    beforeEach(() => {
        gymsRepository = new inMemmoryGymsRepository();
        sut = new createGymUseCase(gymsRepository);
    });

    it('should be able to create a gym', async () => {
        const { gym } = await sut.execute({
            title: 'John Doe Gym',
            description: 'A place to train.',
            phone: '123456789',
            latitude: -23.5,
            longitude: -46.6,
        });

        expect(gym.id).toEqual(expect.any(String));
    });
});
