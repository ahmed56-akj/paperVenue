import { NextResponse } from "next/server";
import { search, type Degree, type Preference, type Query } from "@/lib/publications";

const preferences: Preference[] = ["Free", "Paid", "Both"];
const degrees: Degree[] = ["Bachelor's", "Master's", "MPhil", "PhD", "Postdoctoral", "Independent Researcher", "Other"];

export async function POST(req: Request) {
  let body: Partial<Query> | null;
  try {
    const payload: unknown = await req.json();
    body = typeof payload === "object" && payload !== null
      ? payload as Partial<Query>
      : null;
  } catch {
    return NextResponse.json({ error: "Send a valid JSON search request." }, { status: 400 });
  }
  const department = typeof body?.department === "string" ? body.department.trim() : "";
  const topic = typeof body?.topic === "string" ? body.topic.trim() : "";
  const preference = preferences.find((item) => item === body?.preference);
  const degree = degrees.find((item) => item === body?.degree);
  if (!department || department.length > 120)
    return NextResponse.json({ error: "Enter a department using 1 to 120 characters." }, { status: 400 });
  if (!topic || topic.length > 1000)
    return NextResponse.json({ error: "Enter a research topic using 1 to 1,000 characters." }, { status: 400 });
  if (!preference)
    return NextResponse.json({ error: "Choose Free, Paid or Both publication options." }, { status: 400 });
  if (!degree)
    return NextResponse.json({ error: "Choose your academic level." }, { status: 400 });

  return NextResponse.json({ ...search({ department, topic, preference, degree }) });
}
