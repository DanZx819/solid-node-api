import { app } from '@/app.js';
import { prisma } from '@/lib/prisma.js';
import { createAndAuthUser } from '@/utils/test/create-and-auth-user.js';
import request from 'supertest';
import { afterAll, beforeAll, describe, expect, it } from "vitest"

describe("History Check-ins E2E", () => {

    beforeAll(async () => {
        await app.ready()
    })

    afterAll(async () => {
        await app.close()
    })

    it("should be able to list the history of check-ins", async () => {

        const { token } = await createAndAuthUser(app)

        const user = await prisma.user.findFirstOrThrow({
            where: { email: 'jhon.doe@example.com' }
        })

        const gym = await prisma.gym.create({
            data: {
                title: 'Javascript Gym',
                description: 'Description',
                phone: '1199999999',
                latitude: -27.2092052,
                longitude: -49.6401091,
            }
        })

        await prisma.checkIn.createMany({
            data: [
                { gym_id: gym.id, user_id: user.id },
                { gym_id: gym.id, user_id: user.id },
            ]
        })

        const response = await request(app.server)
            .get('/check-ins/history')
            .set('Authorization', `Bearer ${token}`)
            .send()

        expect(response.statusCode).toEqual(200)
        expect(response.body.checkIns).toHaveLength(2)
        expect(response.body.checkIns).toEqual([
            expect.objectContaining({ gym_id: gym.id }),
            expect.objectContaining({ gym_id: gym.id }),
        ])
    })
})
