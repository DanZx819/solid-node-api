
import { app } from '@/app.js';
import request from 'supertest';
import { afterAll, beforeAll, describe, expect, it } from "vitest"

describe("Refresh Token E2E", () => {

    beforeAll(async () => {
        await app.ready()
    })

    afterAll(async () => {
        await app.close()
    })

    it("should be able to refresh token", async () => {
        // Implement test

        await request(app.server)
            .post('/users')
            .send({
                name: 'Jhon Doe',
                email: 'jhon.doe@example.com',
                password: '123456',
            })


        const authResponse = await request(app.server)
            .post('/sessions')
            .send({
                email: 'jhon.doe@example.com',
                password: '123456',
            })

        const cookies = authResponse.get('Set-Cookie')

        if (!cookies) {
            throw new Error('Authentication cookies were not returned')
        }

        const response = await request(app.server)
            .patch('/token/refresh').set('Cookie', cookies)
            .send()


        expect(response.statusCode).toEqual(200)
        expect(response.body).toEqual({
            token: expect.any(String)
        })
        expect(response.get('Set-Cookie')).toEqual([
            expect.stringContaining('refreshToken=')
        ])
    })
})