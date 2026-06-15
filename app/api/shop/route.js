import { PrismaClient } from "@prisma/client";
//Creating an instance of the prisma
const prisma=new PrismaClient();
export async function GET(){
    const shop=await prisma.shop.findMany()
    return Response.json(shop)
}
