import { NextRequest, NextResponse } from "next/server";
import { BUNDLE_PRODUCT, BUSINESS_INFO } from "@/data/catalog";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const buyerName = String(body.buyerName || "").trim();
    const buyerEmail = String(body.buyerEmail || "").trim();

    if (!buyerEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(buyerEmail)) {
      return NextResponse.json(
        { error: "Please enter a valid email address for digital delivery." },
        { status: 400 }
      );
    }

    const orderRef = `DL-${Date.now().toString(36).toUpperCase()}`;
    const razorpayKeyId = process.env.RAZORPAY_KEY_ID;
    const razorpayKeySecret = process.env.RAZORPAY_KEY_SECRET;

    // If Razorpay server credentials are configured, create a real Razorpay Order
    if (razorpayKeyId && razorpayKeySecret) {
      const auth = Buffer.from(`${razorpayKeyId}:${razorpayKeySecret}`).toString(
        "base64"
      );

      const rzpResponse = await fetch("https://api.razorpay.com/v1/orders", {
        method: "POST",
        headers: {
          Authorization: `Basic ${auth}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          amount: BUNDLE_PRODUCT.priceInr * 100, // paise
          currency: BUNDLE_PRODUCT.currency,
          receipt: orderRef,
          notes: {
            productId: BUNDLE_PRODUCT.id,
            buyerName: buyerName || "Reader",
            buyerEmail,
          },
        }),
      });

      if (!rzpResponse.ok) {
        const rzpErr = await rzpResponse.text();
        console.error("Razorpay order creation failed:", rzpErr);
        return NextResponse.json(
          {
            error:
              "Payment gateway initialization failed. Please try again or use direct checkout.",
          },
          { status: 502 }
        );
      }

      const rzpOrder = await rzpResponse.json();
      return NextResponse.json({
        mode: "razorpay",
        orderId: orderRef,
        razorpayKeyId,
        razorpayOrderId: rzpOrder.id,
        amountInr: BUNDLE_PRODUCT.priceInr,
        currency: BUNDLE_PRODUCT.currency,
        productName: BUNDLE_PRODUCT.name,
      });
    }

    // Default verified live merchant checkout (SuperProfile used by divylibrary.in)
    const checkoutUrl = new URL(BUSINESS_INFO.checkoutUrl);
    checkoutUrl.searchParams.set("email", buyerEmail);
    if (buyerName) {
      checkoutUrl.searchParams.set("name", buyerName);
    }
    checkoutUrl.searchParams.set("ref", orderRef);

    return NextResponse.json({
      mode: "merchant_redirect",
      checkoutUrl: checkoutUrl.toString(),
      orderId: orderRef,
      amountInr: BUNDLE_PRODUCT.priceInr,
      currency: BUNDLE_PRODUCT.currency,
      productName: BUNDLE_PRODUCT.name,
    });
  } catch (error) {
    console.error("Checkout API error:", error);
    return NextResponse.json(
      { error: "Unexpected error preparing checkout. Please try again." },
      { status: 500 }
    );
  }
}
