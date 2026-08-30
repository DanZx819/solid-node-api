import type { CheckIn } from "@/generated/prisma/client.js";
import type { CheckInsRepository } from "@/repositories/checkInsRepository.js";
import type { GymsRepository } from "@/repositories/gymsRepository.js";
import { ResourceNotFoundError } from "@/http/errors/resourceNotFound.js";
import { getDistanceBetweenCoordinates } from "@/utils/getDistanceUserGym.js";
import { MaxDistanceError } from "@/http/errors/maxDistanceError.js";
import { OnSameDayError } from "@/http/errors/OnSameDayError.js";

interface CheckInUseCaseRequest {
    userId: string,
    gymId: string,
    userLatitude: number,
    userLongitude: number
}

interface CheckInUseCaseResponse {
    checkIn: CheckIn
}

export class CheckInUseCase {
    constructor(private checkInRepository: CheckInsRepository, private gymsRepository: GymsRepository
    ) { }

    async execute({
        userId,
        gymId,
        userLatitude,
        userLongitude
    }: CheckInUseCaseRequest): Promise<CheckInUseCaseResponse> {

        const gym = await this.gymsRepository.findById(gymId)

        if (!gym) {
            throw new ResourceNotFoundError();
        }

        //Calcular a distancia entre o usuario e a academia

        const distance = getDistanceBetweenCoordinates({
            latitude: userLatitude,
            longitude: userLongitude
        }, {
            latitude: gym.latitude.toNumber(),
            longitude: gym.longitude.toNumber()
        })

        const MAX_DISTANCE_IN_KILOMETERS = 0.1

        if(distance > MAX_DISTANCE_IN_KILOMETERS){
            throw new MaxDistanceError()
        }

        const checkInsOnSameDay = await this.checkInRepository.findByUserIdOnDate(userId, new Date());

        if (checkInsOnSameDay) {
            throw new OnSameDayError()
        }

        const checkIn = await this.checkInRepository.create({
            gym_id: gymId,
            user_id: userId,
        })

        return {
            checkIn
        }
    }
}