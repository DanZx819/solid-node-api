import { expect, describe, it, beforeEach } from 'vitest';
import { RegisterUseCase } from '@/use-cases/registerUseCase.js';
import { compare } from 'bcryptjs';
import { InMemmoryUsersRepository } from '@/repositories/in-memory/inMemoryUsersRepository.js';
import { UserAlreadyExistsError } from '../../errors/userAlreadyExists.js';

// Unit Test - Testes unitários

let usersRepository: InMemmoryUsersRepository;
let sut: RegisterUseCase;

describe('Register Use Case', () => {
    beforeEach(() => {
        usersRepository = new InMemmoryUsersRepository()
        sut = new RegisterUseCase(usersRepository)
    })

    it('should be able to register', async () => {


        const { user } = await sut.handlerRegister({
            name: 'John Doe',
            email: 'jhondoe@example.com',
            password: '123456',
        })

        expect(user.id).toEqual(expect.any(String))
    })

    it('should hash user password upon registration', async () => {


        const { user } = await sut.handlerRegister({
            name: 'John Doe',
            email: 'jhondoe@example.com',
            password: '123456',
        });

        const isPasswordCorrectlyHashed = await compare('123456', user.password_hash);

        expect(isPasswordCorrectlyHashed).toBe(true);
    })

    it('should not be able to register two users with the same email', async () => {

        const email = "jhondoe@example.com";
        //Cadastra 1 vez
        await sut.handlerRegister({
            name: 'John Doe',
            email,
            password: '123456',
        });

        // Ve se da erro ao tentar cadastrar novamente com o mesmo email
        await expect(() => sut.handlerRegister({
            name: 'John Doe',
            email,
            password: '123456',
        })).rejects.toBeInstanceOf(UserAlreadyExistsError)
    })
})
