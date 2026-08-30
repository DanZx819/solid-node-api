import { app } from '@/app.js';
import { prisma } from '@/lib/prisma.js';
import { createAndAuthUser } from '@/utils/test/create-and-auth-user.js';
import request from 'supertest';
import { afterAll, beforeAll, describe, expect, it } from "vitest"

describe("Validate Check-in E2E", () => {

    beforeAll(async () => {
        await app.ready()
    })

    afterAll(async () => {
        await app.close()
    })

    it("should be able to validate a check-in", async () => {

        const { token } = await createAndAuthUser(app, true)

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

        let checkIn = await prisma.checkIn.create({
            data: {
                gym_id: gym.id,
                user_id: user.id,
            }
        })

        const response = await request(app.server)
            .post(`/check-ins/${checkIn.id}/validate`)
            .set('Authorization', `Bearer ${token}`)
            .send()

        expect(response.statusCode).toEqual(204)

        checkIn = await prisma.checkIn.findUniqueOrThrow({
            where: { id: checkIn.id }
        })

        expect(checkIn.validated_at).toEqual(expect.any(Date))
    })
})
