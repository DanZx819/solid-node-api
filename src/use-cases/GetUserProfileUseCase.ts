import type { UsersRepository } from "@/repositories/users-repository.js";
import type { User } from "@/generated/prisma/client.js";
import { ResourceNotFoundError } from "@/http/errors/resourceNotFound.js";

interface GetUserProfileRequest {
    userId: string
}

interface GetUserProfileResponse {
    user: User;
}

// SOLID 

// D - Dependency Inversion Principle


export class GetUserProfile {

    constructor(private usersRepository: UsersRepository) { }

    async execute({ userId }: GetUserProfileRequest): Promise<GetUserProfileResponse> {

        const user = await this.usersRepository.findById(userId);

        if (!user) {
            throw new ResourceNotFoundError()
        }

        return {
            user,
        }

    }
}

