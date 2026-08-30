import type { FastifyInstance } from "fastify";

import { verifyJWT } from "../../middlewares/verify-jwt.js";
import { search } from "./searchGymsController.js";
import { nearby } from "./nearbyGymsController.js";
import { create } from "./createGymsController.js";
import { verifyUserRole } from "@/http/middlewares/only-admin.js";

export async function gymsRoutes(app: FastifyInstance) {
    app.addHook('onRequest', verifyJWT)

    app.get('/gyms/search', search)
    app.get('/gyms/nearby', nearby)

    app.post('/gyms',{onRequest: [verifyUserRole('ADMIN')]}, create)
}