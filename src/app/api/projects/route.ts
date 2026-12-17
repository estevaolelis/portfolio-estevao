import { connection, NextResponse } from "next/server";
import { getGithubProjects } from "@/services/serviceGithub";

export async function GET() {
  // Without this, the response would be generated once, during the build.
  await connection();

  try {
    const projects = await getGithubProjects();
    return NextResponse.json(projects, {
      headers: {
        "Cache-Control": "public, s-maxage=3600, stale-while-revalidate=59",
      },
    });
  } catch (error) {
    console.error("Failed to load projects:", error);
    return NextResponse.json(
      { error: "Could not load projects from GitHub." },
      { status: 502, headers: { "Cache-Control": "no-store" } },
    );
  }
}
