
import { app } from '@/app.js';
import { createAndAuthUser } from '@/utils/test/create-and-auth-user.js';
import request from 'supertest';
import { afterAll, beforeAll, describe, expect, it } from "vitest"
import { email } from 'zod';

describe("Profile E2E", () => {

    beforeAll(async () => {
        await app.ready()
    })

    afterAll(async () => {
        await app.close()
    })

    it("should be able to get user profile", async () => {
        // Implement test

        const {token} = await createAndAuthUser(app)

        const profileResponse = await request(app.server)
            .get('/me')
            .set('Authorization', `Bearer ${token}`)

        expect(profileResponse.statusCode).toEqual(200)
        expect(profileResponse.body.user).toEqual(
            expect.objectContaining({
                email: 'jhon.doe@example.com',
            }),
        )
    })
})