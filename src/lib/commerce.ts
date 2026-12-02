import { BUNDLE_PRODUCT, BUSINESS_INFO } from "@/data/catalog";

export interface CheckoutRequestPayload {
  buyerName: string;
  buyerEmail: string;
  source?: string;
}

export interface CheckoutSessionResult {
  mode: "razorpay" | "merchant_redirect";
  checkoutUrl?: string;
  orderId: string;
  amountInr: number;
  currency: string;
  razorpayKeyId?: string;
  razorpayOrderId?: string;
  productName: string;
}

/**
 * Initiates a real checkout session via the backend API.
 * Never simulates payment success on the client.
 */
export async function initiateBundleCheckout(
  payload: CheckoutRequestPayload
): Promise<CheckoutSessionResult> {
  const response = await fetch("/api/checkout", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      ...payload,
      productId: BUNDLE_PRODUCT.id,
    }),
  });

  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    throw new Error(
      errorData.error ||
        `Unable to start checkout. Please try again or contact ${BUSINESS_INFO.supportEmail}.`
    );
  }

  return response.json();
}
