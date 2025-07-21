import { type NextRequest, NextResponse } from "next/server"

// M-Pesa API configuration
const MPESA_CONFIG = {
  consumerKey: process.env.MPESA_CONSUMER_KEY || "your_consumer_key",
  consumerSecret: process.env.MPESA_CONSUMER_SECRET || "your_consumer_secret",
  businessShortCode: process.env.MPESA_BUSINESS_SHORTCODE || "174379",
  passkey: process.env.MPESA_PASSKEY || "your_passkey",
  callbackUrl: process.env.MPESA_CALLBACK_URL || "https://yourdomain.com/api/mpesa/callback",
  baseUrl: process.env.MPESA_BASE_URL || "https://sandbox.safaricom.co.ke",
}

// Generate M-Pesa access token
async function generateAccessToken(): Promise<string> {
  const auth = Buffer.from(`${MPESA_CONFIG.consumerKey}:${MPESA_CONFIG.consumerSecret}`).toString("base64")

  try {
    const response = await fetch(`${MPESA_CONFIG.baseUrl}/oauth/v1/generate?grant_type=client_credentials`, {
      method: "GET",
      headers: {
        Authorization: `Basic ${auth}`,
        "Content-Type": "application/json",
      },
    })

    const data = await response.json()
    return data.access_token
  } catch (error) {
    console.error("Failed to generate M-Pesa access token:", error)
    throw new Error("Failed to authenticate with M-Pesa")
  }
}

// Generate password for STK push
function generatePassword(): string {
  const timestamp = new Date()
    .toISOString()
    .replace(/[^0-9]/g, "")
    .slice(0, -3)
  const password = Buffer.from(`${MPESA_CONFIG.businessShortCode}${MPESA_CONFIG.passkey}${timestamp}`).toString(
    "base64",
  )
  return password
}

// Get current timestamp
function getTimestamp(): string {
  return new Date()
    .toISOString()
    .replace(/[^0-9]/g, "")
    .slice(0, -3)
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { phoneNumber, amount, accountReference, transactionDesc } = body

    // Validate input
    if (!phoneNumber || !amount || !accountReference) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 })
    }

    // Format phone number (ensure it starts with 254)
    const formattedPhone = phoneNumber.startsWith("254")
      ? phoneNumber
      : phoneNumber.startsWith("0")
        ? `254${phoneNumber.slice(1)}`
        : `254${phoneNumber}`

    // Generate access token
    const accessToken = await generateAccessToken()

    // Prepare STK push request
    const timestamp = getTimestamp()
    const password = generatePassword()

    const stkPushRequest = {
      BusinessShortCode: MPESA_CONFIG.businessShortCode,
      Password: password,
      Timestamp: timestamp,
      TransactionType: "CustomerPayBillOnline",
      Amount: Math.round(amount),
      PartyA: formattedPhone,
      PartyB: MPESA_CONFIG.businessShortCode,
      PhoneNumber: formattedPhone,
      CallBackURL: MPESA_CONFIG.callbackUrl,
      AccountReference: accountReference,
      TransactionDesc: transactionDesc || "SafeSpace Donation",
    }

    // Make STK push request
    const response = await fetch(`${MPESA_CONFIG.baseUrl}/mpesa/stkpush/v1/processrequest`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${accessToken}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify(stkPushRequest),
    })

    const responseData = await response.json()

    if (response.ok && responseData.ResponseCode === "0") {
      return NextResponse.json({
        merchantRequestId: responseData.MerchantRequestID,
        checkoutRequestId: responseData.CheckoutRequestID,
        responseCode: responseData.ResponseCode,
        responseDescription: responseData.ResponseDescription,
        customerMessage: responseData.CustomerMessage,
      })
    } else {
      return NextResponse.json(
        {
          error: "M-Pesa payment initiation failed",
          details: responseData,
        },
        { status: 400 },
      )
    }
  } catch (error) {
    console.error("M-Pesa STK Push error:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
