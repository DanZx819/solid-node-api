import fastify from "fastify";
import { usersRoutes } from "./http/controllers/users/routes.js";
import { ZodError } from "zod";
import { env } from "./env/index.js";
import fastifyJwt from "@fastify/jwt";
import { gymsRoutes } from "./http/controllers/gyms/routes.js";
import { checkInRoutes } from "./http/controllers/check-ins/routes.js";
import fastifyCookie from "@fastify/cookie"


export const app = fastify();

//MVC - Model View Controller

app.register(fastifyCookie)

app.register(fastifyJwt, {
    secret: env.JWT_SECRET,
    cookie: {
        cookieName: 'refreshToken',
        signed: false,
    },
    sign: {
        expiresIn: '10m',
    }
})



app.register(usersRoutes)
app.register(gymsRoutes)
app.register(checkInRoutes)


app.setErrorHandler((error, request, reply) => {
    if (error instanceof ZodError) {
        return reply.status(400).send({ message: "Validation error.", issues: error.format() });
    }

    if (env.NODE_ENV !== "production") {
        console.error(error);
    } else {
        // TODO: Here we should log the error to an external tool like DataDog/NewRelic/Sentry
    }

    return reply.status(500).send({ message: "Internal server error." });
});