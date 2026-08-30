
import { app } from '@/app.js';
import { createAndAuthUser } from '@/utils/test/create-and-auth-user.js';
import request from 'supertest';
import { afterAll, beforeAll, describe, expect, it } from "vitest"
import { email } from 'zod';

describe("Create Gym E2E", () => {

    beforeAll(async () => {
        await app.ready()
    })

    afterAll(async () => {
        await app.close()
    })

    it("should be able to create a gym", async () => {
        // Implement test

        const { token } = await createAndAuthUser(app, true)

        const response = await request(app.server)
            .post('/gyms')
            .set('Authorization', `Bearer ${token}`)
            .send({
                title: 'Javascript Gym',
                description: 'Description',
                phone: '1199999999',
                latitude: -27.2092852,
                longitude: -49.6301091
            })

        expect(response.statusCode).toEqual(201)
    })
})