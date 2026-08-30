import type { FastifyRequest, FastifyReply } from "fastify";
import { makeGetUserProfileUseCase } from "@/use-cases/factories/MakeGetUserProfileUseCase.js";
import { userInfo } from "node:os";


export async function profile(request: FastifyRequest, reply: FastifyReply) {

    const getUserProfile = makeGetUserProfileUseCase();

    const {user} = await getUserProfile.execute({
        userId: request.user.sub,
    });

    return reply.status(200).send({
        user: {
            ...user,
            password_hash: undefined
        }
    });
}

/**
 * JWT: JSON Web Token
 * 
 * Usuário faz login, envia e-mail/senha, o backend cria um token uinico, não modificavel e stateless
 * 
 * Stateless: Não armazenado em banco de dados ou em memória do servidor, ele carrega em si mesmo
 * todas as informações necessárias para identificar o usuário.
 * 
 * Backend: Quando vai criar o token ele usa uma palavra-chave (string)
 * 
 * Palavra-chave: ftgyuhjiodtvuyagbshujnkdastybudka7dtgvybuhnjsafyb7gasifcg69yb7u
 * 
 * E-mail/senha -> header.payload.sign
 * 
 * Login -> JWT
 * 
 * JWT -> Todas requisições dali pra frente
 * 
 * Header (cabeçalho): Authorization: Bearer JWT
 */