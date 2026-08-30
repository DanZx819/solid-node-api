
import { app } from '@/app.js';
import { createAndAuthUser } from '@/utils/test/create-and-auth-user.js';
import request from 'supertest';
import { afterAll, beforeAll, describe, expect, it } from "vitest"

describe("Search Gym E2E", () => {

    beforeAll(async () => {
        await app.ready()
    })

    afterAll(async () => {
        await app.close()
    })

    it("should be able to search a gym", async () => {
        // Implement test

        const { token } = await createAndAuthUser(app, true)

        await request(app.server)
            .post('/gyms')
            .set('Authorization', `Bearer ${token}`)
            .send({
                title: 'Javascript Gym',
                description: 'Description',
                phone: '1199999999',
                latitude: -27.2092852,
                longitude: -49.6301091
            })

        await request(app.server)
            .post('/gyms')
            .set('Authorization', `Bearer ${token}`)
            .send({
                title: 'Typescript Gym',
                description: 'Description',
                phone: '1199999999',
                latitude: -27.2092852,
                longitude: -49.6301091
            })

        const response = await request(app.server)
            .get('/gyms/search')
            .query({
                query: 'Javascript'
            })
            .set('Authorization', `Bearer ${token}`)
            .send()

        expect(response.statusCode).toEqual(200)
        expect(response.body.gyms).toHaveLength(1)
        expect(response.body.gyms).toEqual([
            expect.objectContaining({
                title: 'Javascript Gym',
            })
        ])

    })
})