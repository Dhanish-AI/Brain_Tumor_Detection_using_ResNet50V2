import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import connectDB from "@/lib/mongodb";
import AnalysisHistory from "@/models/AnalysisHistory";

// GET - Fetch user's analysis history
export async function GET() {
  try {
    const session = await getServerSession(authOptions);
    console.log("History GET - Session:", session ? `User ${session.user?.email}` : "No session");
    
    if (!session?.user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    await connectDB();
    console.log("History GET - DB connected, fetching for userId:", session.user.id);

    const records = await AnalysisHistory.find({ userId: session.user.id })
      .sort({ createdAt: -1 })
      .lean();

    console.log(`History GET - Found ${records.length} records`);
    return NextResponse.json({ success: true, data: records });
  } catch (error) {
    console.error("History GET error:", error);
    return NextResponse.json({ error: "Failed to fetch history" }, { status: 500 });
  }
}

// POST - Save a new analysis
export async function POST(req: NextRequest) {
  try {
    const session = await getServerSession(authOptions);
    console.log("History POST - Session:", session ? `User ${session.user?.email}` : "No session");

    if (!session?.user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body = await req.json();
    console.log("History POST - Received data for prediction:", body.prediction);

    const { imageData, prediction, confidence, allPredictions, customName } = body;

    if (!imageData || !prediction || confidence === undefined) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
    }

    await connectDB();
    console.log("History POST - DB connected, saving for userId:", session.user.id);

    const record = await AnalysisHistory.create({
      userId: session.user.id,
      imageData,
      prediction,
      confidence,
      allPredictions: allPredictions || [],
      customName: customName || "Untitled Analysis",
    });

    console.log("History POST - Saved successfully, id:", record._id);
    return NextResponse.json({ success: true, data: record }, { status: 201 });
  } catch (error) {
    console.error("History POST error:", error);
    return NextResponse.json({ error: "Failed to save analysis" }, { status: 500 });
  }
}

// PATCH - Rename an analysis
export async function PATCH(req: NextRequest) {
  try {
    const session = await getServerSession(authOptions);
    if (!session?.user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { id, customName } = await req.json();

    if (!id || !customName) {
      return NextResponse.json({ error: "ID and name are required" }, { status: 400 });
    }

    await connectDB();

    const record = await AnalysisHistory.findOneAndUpdate(
      { _id: id, userId: session.user.id },
      { customName },
      { new: true }
    );

    if (!record) {
      return NextResponse.json({ error: "Analysis not found" }, { status: 404 });
    }

    return NextResponse.json({ success: true, data: record });
  } catch (error) {
    console.error("History PATCH error:", error);
    return NextResponse.json({ error: "Failed to rename analysis" }, { status: 500 });
  }
}

// DELETE - Delete an analysis
export async function DELETE(req: NextRequest) {
  try {
    const session = await getServerSession(authOptions);
    if (!session?.user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { searchParams } = new URL(req.url);
    const id = searchParams.get("id");

    if (!id) {
      return NextResponse.json({ error: "Analysis ID is required" }, { status: 400 });
    }

    await connectDB();

    const record = await AnalysisHistory.findOneAndDelete({
      _id: id,
      userId: session.user.id,
    });

    if (!record) {
      return NextResponse.json({ error: "Analysis not found" }, { status: 404 });
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("History DELETE error:", error);
    return NextResponse.json({ error: "Failed to delete analysis" }, { status: 500 });
  }
}
