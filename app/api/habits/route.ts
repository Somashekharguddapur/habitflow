import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function GET() {
  const habits = await prisma.habit.findMany({
    orderBy: { createdAt: 'asc' }
  });
  return NextResponse.json(habits);
}

export async function POST(req: Request) {
  const body = await req.json();
  const newHabit = await prisma.habit.create({
    data: {
      name: body.name,
      target: body.target || 'Daily Goal',
      icon: body.icon || 'fa-leaf',
      color: '#6366f1',
      bg: '#eef2ff',
      completed: false
    }
  });
  return NextResponse.json(newHabit);
}

export async function PUT(req: Request) {
  const body = await req.json();
  const { id, completed } = body;
  
  const updatedHabit = await prisma.habit.update({
    where: { id },
    data: { completed }
  });
  
  return NextResponse.json({ success: true, updatedHabit });
}
