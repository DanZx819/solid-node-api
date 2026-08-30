
import { app } from '@/app.js';
import request from 'supertest';
import { afterAll, beforeAll, describe, expect, it } from "vitest"

describe("Authenticate E2E", () => {

    beforeAll(async () => {
        await app.ready()
    })

    afterAll(async () => {
        await app.close()
    })

    it("should be able to authenticate", async () => {
        // Implement test

        await request(app.server)
            .post('/users')
            .send({
                name: 'Jhon Doe',
                email: 'jhon.doe@example.com',
                password: '123456',
            })


        const response = await request(app.server)
            .post('/sessions')
            .send({
                email: 'jhon.doe@example.com',
                password: '123456',
            })

        expect(response.statusCode).toEqual(200)
        expect(response.body.token).toEqual(expect.any(String))
    })
})