import type { CheckIn, Prisma } from "@/generated/prisma/client.js";

export interface CheckInsRepository {
    create(data: Prisma.CheckInUncheckedCreateInput): Promise<CheckIn>
    findManyByCheckIns(userId: string, page: number): Promise<CheckIn[]>
    findByUserIdOnDate(userId: string, date: Date): Promise<CheckIn | null>
    findById(id: string): Promise<CheckIn | null>
    save(checkIn: CheckIn): Promise<CheckIn>  
    countCheckInsByUserId(userId: string): Promise<number>

}