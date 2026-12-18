import { NextResponse } from "next/server";

let items = new Map([
  [1, { id: 1, name: "Demo item", active: true }],
]);
let nextId = 2;

async function readJson(req) {
  try {
    const body = await req.text();
    return body ? JSON.parse(body) : null;
  } catch {
    return null;
  }
}

export async function GET(req) {
  const { searchParams } = new URL(req.url);
  const id = Number(searchParams.get("id"));

  if (id) {
    const item = items.get(id);

    return NextResponse.json(
      item
        ? { success: true, data: item }
        : { success: false, message: "Item not found" },
      { status: item ? 200 : 404 }
    );
  }

  return NextResponse.json({
    success: true,
    data: Array.from(items.values()),
  });
}

export async function POST(req) {
  const data = await readJson(req);
  const item = {
    id: nextId++,
    name: data?.name ?? "Untitled",
    active: data?.active ?? true,
  };
  items.set(item.id, item);

  return NextResponse.json(
    {
      success: true,
      data: item,
    },
    { status: 201 }
  );
}

export async function PUT(req) {
  const data = await readJson(req);
  const id = Number(data?.id);
  const item = items.get(id);

  if (!item) {
    return NextResponse.json(
      { success: false, message: "Item not found" },
      { status: 404 }
    );
  }

  const replaced = {
    id,
    name: data?.name ?? "",
    active: data?.active ?? false,
  };
  items.set(id, replaced);

  return NextResponse.json({
    success: true,
    data: replaced,
  });
}

export async function PATCH(req) {
  const data = await readJson(req);
  const id = Number(data?.id);
  const item = items.get(id);

  if (!item) {
    return NextResponse.json(
      { success: false, message: "Item not found" },
      { status: 404 }
    );
  }

  const updated = { ...item, ...data, id };
  items.set(id, updated);

  return NextResponse.json({
    success: true,
    data: updated,
  });
}

export async function DELETE(req) {
  const data = await readJson(req);
  const id = Number(data?.id);

  if (!items.has(id)) {
    return NextResponse.json(
      { success: false, message: "Item not found" },
      { status: 404 }
    );
  }

  items.delete(id);

  return NextResponse.json({
    success: true,
    message: `Item ${id} deleted`,
  });
}

export async function HEAD() {
  return new NextResponse(null, {
    status: 200,
    headers: {
      "Content-Type": "application/json",
      "X-Item-Count": String(items.size),
    },
  });
}

export async function OPTIONS() {
  return new NextResponse(null, {
    status: 204,
    headers: {
      Allow: "GET, POST, PUT, PATCH, DELETE, HEAD, OPTIONS",
      "Access-Control-Allow-Methods": "GET, POST, PUT, PATCH, DELETE, HEAD, OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type",
    },
  });
}