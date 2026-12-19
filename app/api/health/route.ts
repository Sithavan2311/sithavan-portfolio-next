import { headers } from "next/headers";
import { NextResponse } from "next/server";

export async function GET(request: Request) {
  const reqHeaders = await headers();
  const { searchParams } = new URL(request.url);

  if (searchParams.size > 0 || !reqHeaders) {
    return NextResponse.json(
      { status: "error", error: "Unexpected query parameters." },
      { status: 400, headers: { "Cache-Control": "no-store" } }
    );
  }

  return NextResponse.json(
    { status: "ok" },
    {
      status: 200,
      headers: {
        "Cache-Control": "no-store",
      },
    }
  );
}
