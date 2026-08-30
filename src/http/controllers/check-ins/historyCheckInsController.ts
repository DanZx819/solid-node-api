import type { FastifyRequest, FastifyReply } from "fastify";
import z from "zod";
import { makeFetchUserCheckInsHistoryUseCas } from "@/use-cases/factories/MakeFetchUserCheckInsHistoryUseCase.js";

export async function history(request: FastifyRequest, reply: FastifyReply) {
    const checkInHistoryQuerySchema = z.object({
        page: z.coerce.number().min(1).default(1)
    });

    const { page } = checkInHistoryQuerySchema.parse(request.query);


    const fetchHistoryCheckInsUseCase = makeFetchUserCheckInsHistoryUseCas();

    const { checkIns } = await fetchHistoryCheckInsUseCase.execute({ userId: request.user.sub, page })

    return reply.status(200).send({
        checkIns
    });
}