import { type NextRequest, NextResponse } from "next/server"

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()

    // Log the callback for debugging
    console.log("M-Pesa Callback received:", JSON.stringify(body, null, 2))

    // Extract callback data
    const { Body } = body
    const { stkCallback } = Body

    if (stkCallback) {
      const { MerchantRequestID, CheckoutRequestID, ResultCode, ResultDesc } = stkCallback

      if (ResultCode === 0) {
        // Payment successful
        console.log("Payment successful:", {
          merchantRequestId: MerchantRequestID,
          checkoutRequestId: CheckoutRequestID,
          resultDesc: ResultDesc,
        })

        // Here you would typically:
        // 1. Update your database with the successful payment
        // 2. Send confirmation email to the donor
        // 3. Update any relevant records

        // For now, we'll just log it
        console.log("Processing successful donation...")
      } else {
        // Payment failed or cancelled
        console.log("Payment failed:", {
          merchantRequestId: MerchantRequestID,
          checkoutRequestId: CheckoutRequestID,
          resultCode: ResultCode,
          resultDesc: ResultDesc,
        })
      }
    }

    // Always return success to M-Pesa
    return NextResponse.json({ ResultCode: 0, ResultDesc: "Success" })
  } catch (error) {
    console.error("M-Pesa callback error:", error)
    return NextResponse.json({ ResultCode: 1, ResultDesc: "Error processing callback" })
  }
}
