import type { FastifyInstance } from "fastify";

import { verifyJWT } from "../../middlewares/verify-jwt.js";
import { create } from "./createCheckInController.js";
import { history } from "./historyCheckInsController.js";
import { metrics } from "./metricsCheckInsController.js";
import { validate } from "./validateCheckInsController.js";
import { verifyUserRole } from "@/http/middlewares/only-admin.js";


export async function checkInRoutes(app: FastifyInstance) {
    app.addHook('onRequest', verifyJWT)


    app.post('/gyms/:gymId/check-ins', create)

    app.get('/check-ins/history', history)

    app.get('/check-ins/metrics', metrics)

    app.post('/check-ins/:checkInId/validate', { onRequest: [verifyUserRole('ADMIN')] }, validate)
}