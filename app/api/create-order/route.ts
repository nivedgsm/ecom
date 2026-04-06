import { NextResponse } from "next/server";
import Razorpay from "razorpay";

export async function POST() {
  const razorpay = new Razorpay({
    key_id: "rzp_live_SYE3kTpQvHWaHk",
    key_secret: "vdlNLvtB1HGnxnev7JIgU16v",
  });

  try {
    const order = await razorpay.orders.create({
      amount: 100, // ₹1 (100 paise)
      currency: "INR",
      receipt: "receipt_001",
    });

    return NextResponse.json(order);
  } catch (error) {
    console.error("RAZORPAY ERROR:", error);
    return NextResponse.json(
      { error: "Order creation failed" },
      { status: 500 }
    );
  }
}