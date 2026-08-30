import { expect, describe, it, beforeEach } from 'vitest';
import { RegisterUseCase } from '@/use-cases/registerUseCase.js';
import { compare } from 'bcryptjs';
import { InMemmoryUsersRepository } from '@/repositories/in-memory/inMemoryUsersRepository.js';
import { UserAlreadyExistsError } from '../../errors/userAlreadyExists.js';
import { AuthUseCase } from '@/use-cases/AuthUseCase.js';
import hash from 'bcryptjs';

// Unit Test - Testes unitários
/* const usersRepository = new InMemmoryUsersRepository();
const sut = new AuthUseCase(usersRepository); */

let usersRepository: InMemmoryUsersRepository;
let sut: AuthUseCase;

describe('Authenticate Use Case', () => {

    beforeEach(() => {
        usersRepository = new InMemmoryUsersRepository()
        sut = new AuthUseCase(usersRepository)
    })
    it('should be able to authenticate', async () => {


        await usersRepository.create({
            name: 'John Doe',
            email: 'johndoe@example.com',
            password_hash: await hash.hash('123456', 6),
        });

        const { user } = await sut.execute({
            email: 'johndoe@example.com',
            password: '123456'
        });

        expect(user.id).toEqual(expect.any(String));
    });

    it('should be able not be able to authenticate with wrong email', async () => {


        await expect(() => sut.execute({
            email: 'wrong-email@example.com',
            password: '123456',
        })).rejects.toBeInstanceOf(Error);


    });

    it('should be able not be able to authenticate with wrong password', async () => {

        await usersRepository.create({
            name: 'John Doe',
            email: 'johndoe@example.com',
            password_hash: await hash.hash('123456', 6),
        });

        await expect(() => sut.execute({
            email: 'johndoe@example.com',
            password: 'wrong-password',
        })).rejects.toBeInstanceOf(Error);
    });

})


