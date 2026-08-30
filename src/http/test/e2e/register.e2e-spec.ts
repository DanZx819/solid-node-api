
import { app } from '@/app.js';
import request from 'supertest';
import { afterAll, beforeAll, describe, expect, it } from "vitest"

describe("Register E2E", () => {

    beforeAll(async () =>{
        await app.ready()
    })

    afterAll(async () =>{
        await app.close()
    })

    it("should be able to register", async () => {
        // Implement test
        const response = await request(app.server)
            .post('/users')
            .send({
                name: 'Jhon Doe',
                email: 'jhon.doe@example.com',
                password: '123456',
            })

            expect(response.statusCode).toEqual(201)
    })
})