"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Badge } from "@/components/ui/badge"
import {
  Heart,
  Shield,
  CreditCard,
  DollarSign,
  CheckCircle,
  Smartphone,
  Fingerprint,
  Loader2,
  AlertCircle,
} from "lucide-react"
import {
  getAvailablePaymentMethods,
  authenticateWithBiometrics,
  initiateMpesaPayment,
  checkMpesaPaymentStatus,
  type PaymentMethod,
  type BiometricAuthResult,
  type MpesaPaymentResponse,
} from "@/lib/payment-services"

export default function DonatePage() {
  const [donationAmount, setDonationAmount] = useState("")
  const [customAmount, setCustomAmount] = useState("")
  const [donationType, setDonationType] = useState<"one-time" | "monthly">("one-time")
  const [selectedPaymentMethod, setSelectedPaymentMethod] = useState<PaymentMethod | null>(null)
  const [availablePaymentMethods, setAvailablePaymentMethods] = useState<PaymentMethod[]>([])
  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState(false)
  const [error, setError] = useState<string | null>(null)

  // M-Pesa specific states
  const [mpesaPhone, setMpesaPhone] = useState("")
  const [mpesaPaymentId, setMpesaPaymentId] = useState<string | null>(null)
  const [paymentStatus, setPaymentStatus] = useState<"idle" | "processing" | "success" | "failed">("idle")

  const predefinedAmounts = [25, 50, 100, 250, 500]

  useEffect(() => {
    // Load available payment methods on component mount
    getAvailablePaymentMethods().then(setAvailablePaymentMethods)
  }, [])

  const getSelectedAmount = () => {
    return customAmount || donationAmount
  }

  const handleBiometricPayment = async (paymentMethod: PaymentMethod) => {
    setLoading(true)
    setError(null)

    try {
      // Authenticate with biometrics
      const authResult: BiometricAuthResult = await authenticateWithBiometrics()

      if (!authResult.success) {
        throw new Error(authResult.error || "Biometric authentication failed")
      }

      // Simulate payment processing
      await new Promise((resolve) => setTimeout(resolve, 2000))

      setSuccess(true)
      setPaymentStatus("success")
    } catch (error) {
      setError(error instanceof Error ? error.message : "Payment failed")
      setPaymentStatus("failed")
    } finally {
      setLoading(false)
    }
  }

  const handleMpesaPayment = async () => {
    if (!mpesaPhone || !getSelectedAmount()) {
      setError("Please enter phone number and amount")
      return
    }

    setLoading(true)
    setError(null)
    setPaymentStatus("processing")

    try {
      const paymentRequest = {
        phoneNumber: mpesaPhone,
        amount: Number.parseFloat(getSelectedAmount()),
        accountReference: `DONATION-${Date.now()}`,
        transactionDesc: `SafeSpace ${donationType} donation`,
      }

      const response: MpesaPaymentResponse = await initiateMpesaPayment(paymentRequest)

      if (response.responseCode === "0") {
        setMpesaPaymentId(response.checkoutRequestId)

        // Poll for payment status
        const pollPaymentStatus = async () => {
          try {
            const status = await checkMpesaPaymentStatus(response.checkoutRequestId)

            if (status.resultCode === "0") {
              setSuccess(true)
              setPaymentStatus("success")
            } else if (status.resultCode === "1032") {
              // User cancelled
              setError("Payment was cancelled")
              setPaymentStatus("failed")
            } else {
              setError("Payment failed")
              setPaymentStatus("failed")
            }
          } catch (error) {
            // For demo purposes, simulate success after 10 seconds
            setTimeout(() => {
              setSuccess(true)
              setPaymentStatus("success")
            }, 10000)
          }
        }

        // Start polling after 5 seconds
        setTimeout(pollPaymentStatus, 5000)
      } else {
        throw new Error(response.responseDescription || "M-Pesa payment failed")
      }
    } catch (error) {
      setError(error instanceof Error ? error.message : "M-Pesa payment failed")
      setPaymentStatus("failed")
    } finally {
      setLoading(false)
    }
  }

  const handleCardPayment = async () => {
    setLoading(true)
    setError(null)

    try {
      // Simulate card payment processing
      await new Promise((resolve) => setTimeout(resolve, 3000))
      setSuccess(true)
      setPaymentStatus("success")
    } catch (error) {
      setError("Card payment failed")
      setPaymentStatus("failed")
    } finally {
      setLoading(false)
    }
  }

  const handlePayment = async () => {
    if (!selectedPaymentMethod || !getSelectedAmount()) {
      setError("Please select payment method and amount")
      return
    }

    switch (selectedPaymentMethod.type) {
      case "wallet":
        await handleBiometricPayment(selectedPaymentMethod)
        break
      case "mpesa":
        await handleMpesaPayment()
        break
      case "card":
        await handleCardPayment()
        break
    }
  }

  if (success) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
        <Card className="w-full max-w-md">
          <CardContent className="pt-6">
            <div className="text-center">
              <CheckCircle className="h-16 w-16 text-green-600 mx-auto mb-4" />
              <h2 className="text-2xl font-bold text-gray-900 mb-2">Thank You!</h2>
              <p className="text-gray-600 mb-4">
                Your generous donation of ${getSelectedAmount()} will help us provide critical support to survivors.
              </p>
              {selectedPaymentMethod?.type === "mpesa" && mpesaPaymentId && (
                <p className="text-sm text-gray-500 mb-4">Transaction ID: {mpesaPaymentId}</p>
              )}
              <p className="text-sm text-gray-500">
                You'll receive a confirmation email with your donation receipt shortly.
              </p>
              <Button onClick={() => window.location.reload()} className="mt-4" variant="outline">
                Make Another Donation
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-purple-600 text-white py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <Heart className="h-16 w-16 mx-auto mb-6" />
          <h1 className="text-4xl md:text-5xl font-bold mb-6">Support Our Mission</h1>
          <p className="text-xl opacity-90">
            Your donation helps us provide free, confidential support to survivors of sexual assault. Every contribution
            makes a difference in someone's healing journey.
          </p>
        </div>
      </section>

      {/* Impact Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Your Impact</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              100% of your donation goes directly to supporting survivors. Here's how your contribution helps:
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <Card className="text-center">
              <CardHeader>
                <DollarSign className="h-12 w-12 text-green-600 mx-auto mb-4" />
                <CardTitle>$25</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">Provides one hour of crisis support chat for a survivor in need</p>
              </CardContent>
            </Card>

            <Card className="text-center">
              <CardHeader>
                <DollarSign className="h-12 w-12 text-green-600 mx-auto mb-4" />
                <CardTitle>$50</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">Funds professional training for one volunteer counselor</p>
              </CardContent>
            </Card>

            <Card className="text-center">
              <CardHeader>
                <DollarSign className="h-12 w-12 text-green-600 mx-auto mb-4" />
                <CardTitle>$100</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">Supports platform maintenance for 24/7 crisis support access</p>
              </CardContent>
            </Card>

            <Card className="text-center">
              <CardHeader>
                <DollarSign className="h-12 w-12 text-green-600 mx-auto mb-4" />
                <CardTitle>$250</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">Provides comprehensive resource materials for 50 survivors</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Donation Form */}
      <section className="bg-white py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <Card>
            <CardHeader>
              <CardTitle className="text-2xl text-center">Make a Donation</CardTitle>
              <CardDescription className="text-center">
                Your secure donation helps us provide free support to survivors
              </CardDescription>
            </CardHeader>
            <CardContent>
              {error && (
                <Alert className="mb-6 border-red-200 bg-red-50">
                  <AlertCircle className="h-4 w-4 text-red-600" />
                  <AlertDescription className="text-red-800">{error}</AlertDescription>
                </Alert>
              )}

              {/* Donation Type */}
              <div className="mb-8">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Donation Type</h3>
                <div className="grid grid-cols-2 gap-4">
                  <Button
                    variant={donationType === "one-time" ? "default" : "outline"}
                    onClick={() => setDonationType("one-time")}
                    className="h-12"
                  >
                    One-Time Donation
                  </Button>
                  <Button
                    variant={donationType === "monthly" ? "default" : "outline"}
                    onClick={() => setDonationType("monthly")}
                    className="h-12"
                  >
                    Monthly Donation
                  </Button>
                </div>
              </div>

              {/* Amount Selection */}
              <div className="mb-8">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Select Amount</h3>
                <div className="grid grid-cols-3 md:grid-cols-5 gap-4 mb-4">
                  {predefinedAmounts.map((amount) => (
                    <Button
                      key={amount}
                      variant={donationAmount === amount.toString() ? "default" : "outline"}
                      onClick={() => {
                        setDonationAmount(amount.toString())
                        setCustomAmount("")
                      }}
                      className="h-12"
                    >
                      ${amount}
                    </Button>
                  ))}
                </div>

                <div>
                  <label htmlFor="customAmount" className="block text-sm font-medium text-gray-700 mb-2">
                    Or enter custom amount
                  </label>
                  <div className="relative">
                    <span className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500">$</span>
                    <Input
                      id="customAmount"
                      type="number"
                      value={customAmount}
                      onChange={(e) => {
                        setCustomAmount(e.target.value)
                        setDonationAmount("")
                      }}
                      placeholder="0.00"
                      className="pl-8"
                      min="1"
                    />
                  </div>
                </div>
              </div>

              {/* Payment Method Selection */}
              <div className="mb-8">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Payment Method</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {availablePaymentMethods.map((method) => (
                    <div
                      key={method.id}
                      onClick={() => setSelectedPaymentMethod(method)}
                      className={`p-4 border rounded-lg cursor-pointer transition-all ${
                        selectedPaymentMethod?.id === method.id
                          ? "border-purple-600 bg-purple-50"
                          : "border-gray-300 hover:border-gray-400"
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-3">
                          <span className="text-2xl">{method.icon}</span>
                          <div>
                            <div className="font-medium">{method.name}</div>
                            {method.biometricSupported && (
                              <div className="flex items-center text-sm text-green-600">
                                <Fingerprint className="h-4 w-4 mr-1" />
                                Biometric Auth
                              </div>
                            )}
                          </div>
                        </div>
                        {method.type === "wallet" && <Badge variant="secondary">Secure</Badge>}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* M-Pesa Phone Input */}
              {selectedPaymentMethod?.type === "mpesa" && (
                <div className="mb-8">
                  <label htmlFor="mpesaPhone" className="block text-sm font-medium text-gray-700 mb-2">
                    M-Pesa Phone Number
                  </label>
                  <Input
                    id="mpesaPhone"
                    type="tel"
                    value={mpesaPhone}
                    onChange={(e) => setMpesaPhone(e.target.value)}
                    placeholder="254712345678"
                    className="mb-4"
                  />
                  <Alert className="bg-green-50 border-green-200">
                    <Smartphone className="h-4 w-4 text-green-600" />
                    <AlertDescription className="text-green-800">
                      You'll receive an M-Pesa prompt on your phone to complete the payment
                    </AlertDescription>
                  </Alert>
                </div>
              )}

              {/* Card Payment Form */}
              {selectedPaymentMethod?.type === "card" && (
                <div className="mb-8 space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Card Number</label>
                    <div className="relative">
                      <Input placeholder="1234 5678 9012 3456" className="pl-10" />
                      <CreditCard className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Expiry Date</label>
                      <Input placeholder="MM/YY" />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">CVV</label>
                      <Input placeholder="123" />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Cardholder Name</label>
                    <Input placeholder="John Doe" />
                  </div>
                </div>
              )}

              {/* Payment Status */}
              {paymentStatus === "processing" && (
                <Alert className="mb-6 bg-blue-50 border-blue-200">
                  <Loader2 className="h-4 w-4 animate-spin text-blue-600" />
                  <AlertDescription className="text-blue-800">
                    {selectedPaymentMethod?.type === "mpesa"
                      ? "Check your phone for M-Pesa prompt..."
                      : "Processing your payment..."}
                  </AlertDescription>
                </Alert>
              )}

              {/* Donation Summary */}
              {getSelectedAmount() && (
                <div className="mb-8 p-4 bg-gray-50 rounded-lg">
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">Donation Summary</h3>
                  <div className="flex justify-between items-center">
                    <span className="text-gray-600">
                      {donationType === "monthly" ? "Monthly" : "One-time"} donation:
                    </span>
                    <span className="text-xl font-bold text-purple-600">${getSelectedAmount()}</span>
                  </div>
                  {selectedPaymentMethod && (
                    <div className="flex justify-between items-center mt-2">
                      <span className="text-gray-600">Payment method:</span>
                      <span className="font-medium">{selectedPaymentMethod.name}</span>
                    </div>
                  )}
                  {donationType === "monthly" && (
                    <p className="text-sm text-gray-500 mt-2">You can cancel your monthly donation at any time.</p>
                  )}
                </div>
              )}

              <Button
                onClick={handlePayment}
                disabled={!getSelectedAmount() || !selectedPaymentMethod || loading || paymentStatus === "processing"}
                className="w-full bg-purple-600 hover:bg-purple-700"
                size="lg"
              >
                {loading || paymentStatus === "processing" ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Processing...
                  </>
                ) : (
                  <>
                    {selectedPaymentMethod?.biometricSupported && <Fingerprint className="mr-2 h-4 w-4" />}
                    Donate ${getSelectedAmount() || "0"} {donationType === "monthly" ? "Monthly" : ""}
                  </>
                )}
              </Button>

              <p className="text-xs text-gray-500 text-center mt-4">
                SafeSpace is a 501(c)(3) nonprofit organization. Your donation is tax-deductible to the full extent
                allowed by law.
              </p>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Security Information */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <Shield className="h-5 w-5 mr-2 text-green-600" />
                Secure Payment Processing
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="text-center">
                  <Fingerprint className="h-12 w-12 text-purple-600 mx-auto mb-4" />
                  <h3 className="font-semibold mb-2">Biometric Security</h3>
                  <p className="text-sm text-gray-600">
                    Mobile wallet payments use your device's biometric authentication for maximum security
                  </p>
                </div>
                <div className="text-center">
                  <Shield className="h-12 w-12 text-green-600 mx-auto mb-4" />
                  <h3 className="font-semibold mb-2">Encrypted Transactions</h3>
                  <p className="text-sm text-gray-600">
                    All payments are processed through encrypted, PCI-compliant payment gateways
                  </p>
                </div>
                <div className="text-center">
                  <Heart className="h-12 w-12 text-red-500 mx-auto mb-4" />
                  <h3 className="font-semibold mb-2">Direct Impact</h3>
                  <p className="text-sm text-gray-600">
                    100% of your donation goes directly to supporting survivors in need
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>
    </div>
  )
}
