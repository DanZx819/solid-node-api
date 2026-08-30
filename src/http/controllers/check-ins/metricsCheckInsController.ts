import type { FastifyRequest, FastifyReply } from "fastify";
import z from "zod";
import { makeGetUserMetricsUseCase } from "@/use-cases/factories/MakeGetUserMetricsUseCase.js";

export async function metrics(request: FastifyRequest, reply: FastifyReply) {
    const fetchMetricsCheckInsUseCase = makeGetUserMetricsUseCase();

    const { checkInsCount } = await fetchMetricsCheckInsUseCase.execute({ userId: request.user.sub})

    return reply.status(200).send({
        checkInsCount
    });
}