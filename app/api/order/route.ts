import { NextRequest, NextResponse } from "next/server";
import { OrderFormData } from "@/types";

export async function POST(request: NextRequest) {
  try {
    const body: OrderFormData = await request.json();

    // Validate required fields
    if (!body.name || !body.phone || !body.address) {
      return NextResponse.json(
        { error: "Missing required fields: name, phone, address" },
        { status: 400 },
      );
    }

    if (!body.items || body.items.length === 0) {
      return NextResponse.json(
        { error: "Order must contain at least one item" },
        { status: 400 },
      );
    }

    // Build WhatsApp message
    const itemsList = body.items
      .map((item) => `• ${item.name} x${item.quantity} (${item.priceLabel})`)
      .join("\n");

    const whatsappMessage = encodeURIComponent(
      `🛍️ New Order — Misi's MiniStore!\n\n` +
      `👤 Name: ${body.name}\n` +
      `📞 Phone: ${body.phone}\n` +
      `📍 Address: ${body.address}\n` +
      `📦 Items:\n${itemsList}\n` +
      `📝 Notes: ${body.notes || "None"}`
    );

    const ownerNumber = process.env.STORE_OWNER_WHATSAPP;
    const whatsappURL = `https://wa.me/${ownerNumber}?text=${whatsappMessage}`;

    return NextResponse.json(
      {
        success: true,
        message: "Order received successfully! We will contact you shortly.",
        whatsappURL,
      },
      { status: 200 },
    );
  } catch (error) {
    console.error("Order API error:", error);
    return NextResponse.json(
      { error: "Failed to process order. Please try again." },
      { status: 500 },
    );
  }
}