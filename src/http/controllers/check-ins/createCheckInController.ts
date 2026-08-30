import type { FastifyRequest, FastifyReply } from "fastify";
import z from "zod";
import { makeCheckInUseCase } from "@/use-cases/factories/MakeCheckInUseCase.js";

export async function create(request: FastifyRequest, reply: FastifyReply) {

    const createCheckInsParamsSchema = z.object({
        gymId: z.string()
    })

    const createCheckInBodySchema = z.object({
        latitude: z.number().refine(value => {
            return Math.abs(value) <= 90
        }),
        longitude: z.number().refine(value => {
            return Math.abs(value) <= 180
        }),
    });

    const { gymId } = createCheckInsParamsSchema.parse(request.params)

    const { latitude, longitude } = createCheckInBodySchema.parse(request.body);


    const createCheckInUseCase = makeCheckInUseCase();

    await createCheckInUseCase.execute({
        userId: request.user.sub,
        gymId: gymId,
        userLatitude: latitude,
        userLongitude: longitude,
    })
    return reply.status(201).send();
}