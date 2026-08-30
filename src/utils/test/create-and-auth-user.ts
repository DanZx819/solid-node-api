
import { prisma } from "@/lib/prisma.js";
import { hash } from "bcryptjs";
import type { FastifyInstance } from "fastify";
import request from "supertest"


export async function createAndAuthUser(app: FastifyInstance,  isAdmin = false) {
    const user = await prisma.user.create({
        data: {
            name: 'Jhn Doe',
            email: 'jhon.doe@example.com',
            password_hash: await hash('123456', 6),
            role: isAdmin ? 'ADMIN' : 'MEMBER'
        }
    })


    const authResponse = await request(app.server)
        .post('/sessions')
        .send({
            email: 'jhon.doe@example.com',
            password: '123456',
        })

    const { token } = authResponse.body

    return {
        token,
    }
}