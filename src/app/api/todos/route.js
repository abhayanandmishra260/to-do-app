import { NextResponse } from "next/server";
import dbConnect from "@/lib/db";
import Todo from "@/models/Todo";

// GET: Fetch all todos
export async function GET() {
  try {
    await dbConnect();

    const todos = await Todo.find().sort({
      createdAt: -1,
    });

    return NextResponse.json({ todos });

  } catch (error) {
    console.error("GET todos:", error);

    return NextResponse.json(
      { message: "Failed to fetch todos" },
      { status: 500 }
    );
  }
}

// POST: Create a new todo
export async function POST(request) {
  try {
    const { title } = await request.json();

    if (
      typeof title !== "string" ||
      !title.trim()
    ) {
      return NextResponse.json(
        { message: "Todo title is required" },
        { status: 400 }
      );
    }

    await dbConnect();

    const todo = await Todo.create({
      title: title.trim(),
    });

    return NextResponse.json(
      { todo },
      { status: 201 }
    );

  } catch (error) {
    console.error("POST todo:", error);

    return NextResponse.json(
      { message: "Failed to create todo" },
      { status: 500 }
    );
  }
}