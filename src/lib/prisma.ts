import { env } from "@/env/index.js";
import { PrismaClient } from "@/generated/prisma/client.js";
import { PrismaPg } from "@prisma/adapter-pg";

// Com driver adapters (Prisma 7) o `?schema=` da connection string não é
// aplicado automaticamente: precisa ser repassado ao adapter.
const schema = new URL(env.DATABASE_URL).searchParams.get("schema") ?? "public";

export const prisma = new PrismaClient({
    adapter: new PrismaPg(
        {
            connectionString: env.DATABASE_URL,
            // O adapter só informa o schema ao query engine (queries do ORM saem
            // qualificadas). Queries de `$queryRaw` sem qualificação usam o
            // search_path da conexão, então ele precisa apontar para o schema.
            options: `-c search_path="${schema}"`,
        },
        { schema },
    ),
    log: env.NODE_ENV === "dev" ? ["query"] : [],
});
