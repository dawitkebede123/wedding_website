import { NextResponse } from "next/server";
import { promises as fs } from "fs";
import path from "path";

type RsvpEntry = {
  name: string;
  email: string;
  status: string;
  createdAt: string;
};

const dataDir = path.join(process.cwd(), "data");
const dataFile = path.join(dataDir, "rsvp.json");

async function readEntries() {
  try {
    const fileContents = await fs.readFile(dataFile, "utf-8");
    const parsed = JSON.parse(fileContents);
    return Array.isArray(parsed) ? (parsed as RsvpEntry[]) : [];
  } catch {
    return [];
  }
}

export async function POST(request: Request) {
  const body = await request.json().catch(() => null);

  if (!body?.name || !body?.email || !body?.status) {
    return NextResponse.json(
      { error: "Name, email, and status are required." },
      { status: 400 }
    );
  }

  const entry: RsvpEntry = {
    name: body.name,
    email: body.email,
    status: body.status,
    createdAt: new Date().toISOString(),
  };

  await fs.mkdir(dataDir, { recursive: true });
  const entries = await readEntries();
  entries.push(entry);
  await fs.writeFile(dataFile, JSON.stringify(entries, null, 2), "utf-8");

  return NextResponse.json({ ok: true });
}

