import prisma from "@/lib/prisma";
import { NextResponse } from "next/server";
import * as XLSX from "xlsx";

export async function POST(req: Request) {
    const formData = await req.formData();
    const file = formData.get("file") as File;

    if (!file) {
        return NextResponse.json({ error: "No file uploaded" }, { status: 400 });
    }

    const buffer = Buffer.from(await file.arrayBuffer());
    const workbook = XLSX.read(buffer);
    const sheet = workbook.Sheets[workbook.SheetNames[0]];
    const rows = XLSX.utils.sheet_to_json<any>(sheet);

    let inserted = 0;
    let skipped = 0;

    const data = rows.map((row) => {
        if (!row.email || !row.name) {
            skipped++;
            return null;
        }

        return {
            name: row.name,
            email: row.email,
            phone: row.phone || null,
            purchaseDate: new Date(row.purchaseDate),
            city: row.city,
            country: row.country,
        };
    }).filter(Boolean);

    const result = await prisma.customer.createMany({
        data: [{
            name: "test ing",
            email: "",
            phone: null,
            purchaseDate: new Date(),
            city: "",
            country: "",
        }],
        skipDuplicates: true,
    });

    inserted = result.count;

    return NextResponse.json({
        inserted,
        skipped,
        total: rows.length,
    });
}

export async function GET(req: Request) {
    const { searchParams } = new URL(req.url);

    const page = Number(searchParams.get("page") || 1);
    const limit = 10;

    const city = searchParams.get("city");
    const country = searchParams.get("country");

    const customers = await prisma.customer.findMany({
        where: {
            city: city || undefined,
            country: country || undefined,
        },
        skip: (page - 1) * limit,
        take: limit,
        orderBy: { createdAt: "desc" },
    });

    return NextResponse.json(customers);
}