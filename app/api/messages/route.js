import { NextResponse } from "next/server"
import { PrismaClient } from "@prisma/client"

const prisma = new PrismaClient()

export async function GET() {
  try {
    const messages = await prisma.message.findMany({
      orderBy: { createdAt: "desc" }
    })
    return NextResponse.json(messages)
  } catch (error) {
    return NextResponse.json({ error: "Server error" }, { status: 500 })
  }
}