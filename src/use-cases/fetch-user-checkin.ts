import type { CheckIn } from "@/generated/prisma/client.js"
import type { CheckInsRepository } from "@/repositories/checkInsRepository.js"

interface FetchUserCheckInsRequest {
    userId: string,
    page: number,
}

interface FetchUserCheckInsResponse {
    checkIns: CheckIn[]
}

export class FetchUserCheckInsUseCase {
    constructor(private checkinsRepository: CheckInsRepository) { }

    async execute({ userId, page }: FetchUserCheckInsRequest): Promise<FetchUserCheckInsResponse> {
        const checkIns = await this.checkinsRepository.findManyByCheckIns(userId, page)

        return { checkIns }
    }
}