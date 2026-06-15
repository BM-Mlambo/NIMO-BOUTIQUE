import { NextResponse } from "next/server"

export async function GET() {
  try {
    const stats = {
      products: 500,
      customers: 2000,
      authentic: 100
    }
    return NextResponse.json(stats)
  } catch (error) {
    return NextResponse.json({ error: "Failed to fetch stats" }, { status: 500 })
  }
}