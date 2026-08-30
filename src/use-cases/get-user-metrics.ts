import type { CheckInsRepository } from "@/repositories/checkInsRepository.js"

interface GetUserMetricsRequest {
    userId: string
}


interface GetUserMetricsResponse {
    checkInsCount: number
}

export class GetUserMetricsUseCase {

    constructor(private checkInsRepository: CheckInsRepository) { }

    async execute({ userId }: GetUserMetricsRequest): Promise<GetUserMetricsResponse> {
        const checkInsCount = await this.checkInsRepository.countCheckInsByUserId(userId)

        return {
            checkInsCount
        }
    }

}