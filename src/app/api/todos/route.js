import { NextResponse } from "next/server";
import dbConnect from "@/lib/db";
import Todo from "@/models/Todo";
import {
  getCache,
  setCache,
  deleteCache,
  TODOS_CACHE_KEY,
} from "@/lib/cache";

const CACHE_TTL = 60;

// GET: Fetch all todos with Redis caching
export async function GET() {
  try {
    // 1. Check Redis first
    const cachedTodos = await getCache(TODOS_CACHE_KEY);

    if (cachedTodos !== null) {
      console.log("Todos: Redis CACHE HIT");

      return NextResponse.json(
        { todos: cachedTodos },
        {
          headers: {
            "X-Cache": "HIT",
          },
        }
      );
    }

    console.log("Todos: Redis CACHE MISS");

    // 2. Connect to MongoDB only on cache miss
    await dbConnect();

    // 3. Fetch todos from MongoDB
    const todos = await Todo.find()
      .sort({ createdAt: -1 })
      .lean();

    // 4. Store results in Redis for 60 seconds
    await setCache(TODOS_CACHE_KEY, todos, CACHE_TTL);

    // 5. Return MongoDB results
    return NextResponse.json(
      { todos },
      {
        headers: {
          "X-Cache": "MISS",
        },
      }
    );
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

    if (typeof title !== "string" || !title.trim()) {
      return NextResponse.json(
        { message: "Todo title is required" },
        { status: 400 }
      );
    }

    await dbConnect();

    const todo = await Todo.create({
      title: title.trim(),
    });

    await deleteCache(TODOS_CACHE_KEY);

    return NextResponse.json({ todo }, { status: 201 });
  } catch (error) {
    console.error("POST todo:", error);

    return NextResponse.json(
      { message: "Failed to create todo" },
      { status: 500 }
    );
  }
}
