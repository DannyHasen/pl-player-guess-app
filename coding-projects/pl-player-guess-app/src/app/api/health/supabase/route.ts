import { NextResponse } from "next/server";
import { supabase } from "@/lib/supabase";

export async function GET() {
  try {
    const { error } = await supabase.from("players").select("id").limit(1);

    if (error) {
      return NextResponse.json(
        {
          ok: false,
          message: "Connected, but players table not created yet",
          details: error.message,
        },
        { status: 200 }
      );
    }

    return NextResponse.json({
      ok: true,
      message: "Supabase connected successfully",
    });
  } catch (err) {
    return NextResponse.json(
      {
        ok: false,
        message: "Connection failed",
        details: err instanceof Error ? err.message : "Unknown error",
      },
      { status: 500 }
    );
  }
}