import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';

export async function GET() {
  try {
    const campaigns = await prisma.campaign.findMany({
      orderBy: { createdAt: 'desc' },
      include: {
        stats: true,
      },
    });
    return NextResponse.json(campaigns);
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to fetch campaigns' },
      { status: 500 }
    );
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    
    const campaign = await prisma.campaign.create({
      data: {
        name: body.name,
        subject: body.subject,
        content: body.content,
        fromName: body.fromName,
        fromEmail: body.fromEmail,
        replyTo: body.replyTo || body.fromEmail,
        segment: body.segment || 'all',
        status: body.status || 'draft',
        scheduledFor: body.scheduledFor ? new Date(body.scheduledFor) : null,
        stats: {
          create: {
            recipients: 0,
            sent: 0,
            opens: 0,
            clicks: 0,
            bounces: 0,
            unsubscribes: 0,
          },
        },
      },
      include: {
        stats: true,
      },
    });

    return NextResponse.json(campaign, { status: 201 });
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to create campaign' },
      { status: 500 }
    );
  }
}