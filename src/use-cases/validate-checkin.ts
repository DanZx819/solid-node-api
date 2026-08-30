import type { CheckIn } from "@/generated/prisma/client.js";
import type { CheckInsRepository } from "@/repositories/checkInsRepository.js";
import type { GymsRepository } from "@/repositories/gymsRepository.js";
import { ResourceNotFoundError } from "@/http/errors/resourceNotFound.js";
import { getDistanceBetweenCoordinates } from "@/utils/getDistanceUserGym.js";
import { MaxDistanceError } from "@/http/errors/maxDistanceError.js";
import { OnSameDayError } from "@/http/errors/OnSameDayError.js";
import dayjs from "dayjs";
import { TimeErrorCheckIn } from "@/http/errors/timeErrorCheckIn.js";

interface ValidateCheckInUseCaseRequest {
    checkInId: string
}

interface ValidateCheckInUseCaseResponse {
    checkIn: CheckIn
}

export class ValidateCheckInUseCase {
    constructor(private checkInRepository: CheckInsRepository) { }

    async execute({
        checkInId
    }: ValidateCheckInUseCaseRequest): Promise<ValidateCheckInUseCaseResponse> {

        const checkIn = await this.checkInRepository.findById(checkInId)

        if (!checkIn) {
            throw new ResourceNotFoundError();
        }

        //Calcular a distancia entre o usuario e a academia

        const distanceInMinutesFromCheckInCreation = dayjs(new Date()).diff(
            checkIn.created_at,
            'minutes'
        )

        if (distanceInMinutesFromCheckInCreation > 20) {
            throw new TimeErrorCheckIn();
        }

        checkIn.validated_at = new Date()

        await this.checkInRepository.save(checkIn)

        return {
            checkIn
        }
    }
}