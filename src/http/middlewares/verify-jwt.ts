import type { FastifyReply, FastifyRequest } from "fastify";

export async function verifyJWT(
    request: FastifyRequest,
    reply: FastifyReply,
): Promise<void> {
    try {
        await request.jwtVerify()
    } catch (err) {
        reply.status(401).send({ message: "Unauthorized." })
    }
}
