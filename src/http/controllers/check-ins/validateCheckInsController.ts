import type { FastifyRequest, FastifyReply } from "fastify";
import z from "zod";
import { makeCheckInUseCase } from "@/use-cases/factories/MakeCheckInUseCase.js";
import { makeValidateCheckInUseCas } from "@/use-cases/factories/MakeValidateCheckInUseCase.js";

export async function validate(request: FastifyRequest, reply: FastifyReply) {

    const validateCheckInsParamsSchema = z.object({
        checkInId: z.string()
    })

    const { checkInId } = validateCheckInsParamsSchema.parse(request.params)


    const validateCheckIn = makeValidateCheckInUseCas();

    await validateCheckIn.execute({
        checkInId
    })
    return reply.status(204).send();
}