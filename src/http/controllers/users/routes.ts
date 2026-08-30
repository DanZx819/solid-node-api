import type { FastifyInstance } from "fastify";
import { register } from "./registerController.js";
import { authenticate } from "./authenticateController.js";
import { profile } from "./profileController.js";
import { verifyJWT } from "../../middlewares/verify-jwt.js";
import { refresh } from "./refreshController.js";

export async function usersRoutes(app: FastifyInstance) {
    app.post("/users", register);

    app.post("/sessions", authenticate);

    app.patch('/token/refresh', refresh);

    /**Authenticated */
    app.get('/me', { onRequest: [verifyJWT] }, profile);
}