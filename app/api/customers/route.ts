import prisma from "@/lib/prisma";
import { NextResponse } from "next/server";

export async function POST(req: Request) {
  const body = await req.json();

  const customer = await prisma.customer.create({
    data: body,
  });

  return NextResponse.json(customer);
}

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);

  const city = searchParams.get("city");
  const country = searchParams.get("country");

  const customers = await prisma.customer.findMany({
    where: {
      city: city || undefined,
      country: country || undefined,
    },
    orderBy: { createdAt: "desc" },
  });

  return NextResponse.json(customers);
}