import { NextResponse } from "next/server";
import mongoose from "mongoose";

import dbConnect from "@/lib/db";
import Todo from "@/models/Todo";
import { deleteCache, TODOS_CACHE_KEY } from "@/lib/cache";

// PATCH: Update an existing todo
export async function PATCH(request, { params }) {
  try {
    const { id } = await params;

    if (!mongoose.isValidObjectId(id)) {
      return NextResponse.json(
        { message: "Invalid todo ID" },
        { status: 400 }
      );
    }

    const body = await request.json();
    const updates = {};

    if (typeof body.title === "string") {
      const title = body.title.trim();

      if (!title) {
        return NextResponse.json(
          { message: "Title cannot be empty" },
          { status: 400 }
        );
      }

      updates.title = title;
    }

    if (typeof body.completed === "boolean") {
      updates.completed = body.completed;
    }

    if (Object.keys(updates).length === 0) {
      return NextResponse.json(
        { message: "No valid updates provided" },
        { status: 400 }
      );
    }

    await dbConnect();

    const todo = await Todo.findByIdAndUpdate(
      id,
      updates,
      {
        returnDocument: 'after', 
        runValidators: true,
      }
    );

    if (!todo) {
      return NextResponse.json(
        { message: "Todo not found" },
        { status: 404 }
      );
    }
    await deleteCache(TODOS_CACHE_KEY);

    return NextResponse.json({ todo });

  } catch (error) {
    console.error("PATCH todo:", error);

    return NextResponse.json(
      { message: "Failed to update todo" },
      { status: 500 }
    );
  }
}

// DELETE: Delete an existing todo
export async function DELETE(request, { params }) {
  try {
    const { id } = await params;

    if (!mongoose.isValidObjectId(id)) {
      return NextResponse.json(
        { message: "Invalid todo ID" },
        { status: 400 }
      );
    }

    await dbConnect();

    const todo = await Todo.findByIdAndDelete(id);

    if (!todo) {
      return NextResponse.json(
        { message: "Todo not found" },
        { status: 404 }
      );
    }
    await deleteCache(TODOS_CACHE_KEY);

    return NextResponse.json({
      message: "Todo deleted successfully",
    });

  } catch (error) {
    console.error("DELETE todo:", error);

    return NextResponse.json(
      { message: "Failed to delete todo" },
      { status: 500 }
    );
  }
}