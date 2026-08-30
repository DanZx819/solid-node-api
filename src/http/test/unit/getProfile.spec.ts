import { expect, describe, it, beforeEach } from 'vitest';
import { InMemmoryUsersRepository } from '@/repositories/in-memory/inMemoryUsersRepository.js';
import { GetUserProfile } from '@/use-cases/GetUserProfileUseCase.js';
import { ResourceNotFoundError } from '../../errors/resourceNotFound.js';
import hash from 'bcryptjs';


// Unit Test - Testes unitários
/* const usersRepository = new InMemmoryUsersRepository();
const sut = new GetUserProfile (usersRepository); */

let usersRepository: InMemmoryUsersRepository;
let sut: GetUserProfile;

describe('Authenticate Use Case', () => {

    beforeEach(() => {
        usersRepository = new InMemmoryUsersRepository()
        sut = new GetUserProfile(usersRepository)
    })


    it('should be able to get user', async () => {


        const createdUser = await usersRepository.create({
            name: 'John Doe',
            email: 'johndoe@example.com',
            password_hash: await hash.hash('123456', 6),
        });
        const { user } = await sut.execute({
            userId: createdUser.id
        });

        expect(user.id).toEqual(expect.any(String));
        expect(user.name).toEqual('John Doe');
    });


    it('should be able not be able to get user profile with non-existing id', async () => {
        await expect(() => sut.execute({
            userId: 'non-existing-id',
        })).rejects.toBeInstanceOf(ResourceNotFoundError);
    });

});



