import Checkout from "@/components/checkout"

export default function CheckoutPage() {
  return (
    <main className="min-h-screen bg-background flex items-center justify-center p-4">
      <div className="w-full max-w-lg">
        <div className="text-center mb-8">
          <h1 className="text-2xl font-bold text-foreground mb-2">Complete Your Purchase</h1>
          <p className="text-muted-foreground">CMONEY AI Income System - $29/month</p>
        </div>
        <Checkout productId="cmoney-ai-system" />
      </div>
    </main>
  )
}
