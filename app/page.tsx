"use client"

import { useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Check, Zap, Smartphone, DollarSign, Sparkles, Video, ListChecks, Target, Copy, CheckCircle } from "lucide-react"

export default function LandingPage() {
  const [showConfirmation, setShowConfirmation] = useState(false)
  const [copied, setCopied] = useState(false)

  const cryptoAddress = "cmoney23fab$paystring.crypto.com"
  const stripeLink = "/checkout"

  const handleCopyAddress = async () => {
    await navigator.clipboard.writeText(cryptoAddress)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const benefits = [
    { icon: DollarSign, text: "Start with $10" },
    { icon: Zap, text: "Beginner Friendly" },
    { icon: Smartphone, text: "Works from your phone" },
  ]

  const features = [
    { icon: Sparkles, title: "AI Money Tools", description: "Generate income ideas automatically" },
    { icon: Video, title: "Viral Script Generator", description: "TikTok scripts that convert" },
    { icon: ListChecks, title: "Step-by-Step System", description: "Easy to follow guide" },
    { icon: Target, title: "Content Strategy", description: "That actually converts" },
  ]

  const steps = [
    { number: "1", title: "Watch content" },
    { number: "2", title: "Copy the system" },
    { number: "3", title: "Use AI tools" },
    { number: "4", title: "Start building income" },
  ]

  if (showConfirmation) {
    return (
      <main className="min-h-screen flex items-center justify-center p-4">
        <Card className="w-full max-w-md border-primary/30 bg-card">
          <CardContent className="pt-8 pb-8 text-center">
            <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-primary/20">
              <CheckCircle className="h-8 w-8 text-primary" />
            </div>
            <h2 className="mb-2 text-2xl font-bold text-foreground">Payment Received!</h2>
            <p className="mb-6 text-muted-foreground">
              Check your email for access instructions and next steps.
            </p>
            <Button
              variant="outline"
              onClick={() => setShowConfirmation(false)}
              className="w-full"
            >
              Back to Home
            </Button>
          </CardContent>
        </Card>
      </main>
    )
  }

  return (
    <main className="min-h-screen">
      {/* Hero Section */}
      <section className="relative overflow-hidden px-4 py-16 md:py-24">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-primary/10 via-transparent to-transparent" />
        
        <div className="relative mx-auto max-w-4xl text-center">
          <h1 className="mb-6 text-balance text-4xl font-bold tracking-tight text-foreground md:text-5xl lg:text-6xl">
            Turn Attention Into Income Using AI
          </h1>
          
          <p className="mx-auto mb-2 text-lg text-muted-foreground md:text-xl">
            No experience. No complicated setup.
          </p>
          <p className="mx-auto mb-8 text-lg text-foreground font-medium md:text-xl">
            Just copy a system that works.
          </p>

          {/* Benefits */}
          <div className="mb-10 flex flex-wrap items-center justify-center gap-4 md:gap-8">
            {benefits.map((benefit) => (
              <div key={benefit.text} className="flex items-center gap-2 text-foreground">
                <div className="flex h-6 w-6 items-center justify-center rounded-full bg-primary/20">
                  <benefit.icon className="h-3.5 w-3.5 text-primary" />
                </div>
                <span className="text-sm md:text-base">{benefit.text}</span>
              </div>
            ))}
          </div>

          {/* Primary CTA */}
          <Button
            asChild
            className="bg-primary text-primary-foreground hover:bg-primary/90 px-8 py-6 text-lg font-semibold"
            size="lg"
          >
            <Link href={stripeLink}>Start Now ($29/month)</Link>
          </Button>

          {/* Crypto Option */}
          <div className="mt-6 flex flex-col items-center gap-2">
            <p className="text-sm text-muted-foreground">Or pay with crypto:</p>
            <button
              onClick={handleCopyAddress}
              className="flex items-center gap-2 rounded-lg border border-border bg-muted/50 px-4 py-2 font-mono text-sm text-foreground transition-colors hover:bg-muted"
            >
              {cryptoAddress}
              {copied ? (
                <Check className="h-4 w-4 text-primary" />
              ) : (
                <Copy className="h-4 w-4 text-muted-foreground" />
              )}
            </button>
          </div>
        </div>
      </section>

      {/* What You Get Section */}
      <section className="px-4 py-12">
        <div className="mx-auto max-w-4xl">
          <h2 className="mb-8 text-center text-2xl font-bold text-foreground md:text-3xl">
            What You Get
          </h2>
          
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {features.map((feature) => (
              <Card key={feature.title} className="border-border/50 bg-card/50 backdrop-blur">
                <CardContent className="p-6 text-center">
                  <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-primary/20">
                    <feature.icon className="h-6 w-6 text-primary" />
                  </div>
                  <h3 className="mb-1 font-semibold text-foreground">{feature.title}</h3>
                  <p className="text-sm text-muted-foreground">{feature.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="px-4 py-12">
        <div className="mx-auto max-w-2xl">
          <h2 className="mb-8 text-center text-2xl font-bold text-foreground md:text-3xl">
            How It Works
          </h2>
          
          <div className="space-y-4">
            {steps.map((step) => (
              <div
                key={step.number}
                className="flex items-center gap-4 rounded-lg border border-border/50 bg-card/50 p-4"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary font-bold text-primary-foreground">
                  {step.number}
                </div>
                <span className="text-foreground font-medium">{step.title}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Real Talk Section */}
      <section className="px-4 py-12">
        <div className="mx-auto max-w-2xl">
          <Card className="border-accent/30 bg-card">
            <CardContent className="p-6 md:p-8 text-center">
              <h2 className="mb-4 text-xl font-bold text-foreground md:text-2xl">
                Real Talk
              </h2>
              <p className="mb-2 text-muted-foreground">This is not instant money.</p>
              <p className="mb-4 text-muted-foreground">This is a system:</p>
              <p className="mb-4 text-lg font-semibold text-foreground">
                Attention → AI → Offer → Income
              </p>
              <p className="text-muted-foreground">If you stay consistent, it builds.</p>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Final CTA Section */}
      <section className="px-4 py-12">
        <div className="mx-auto max-w-md text-center">
          <Button
            asChild
            className="w-full bg-primary text-primary-foreground hover:bg-primary/90 py-6 text-lg font-semibold"
            size="lg"
          >
            <Link href={stripeLink}>Copy My System Now</Link>
          </Button>
          
          <button
            onClick={() => setShowConfirmation(true)}
            className="mt-4 text-sm text-muted-foreground underline-offset-4 hover:underline"
          >
            Already paid? Click here to unlock access
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border/50 px-4 py-8">
        <p className="text-center text-sm text-muted-foreground">
          CMONEY AI Income System
        </p>
      </footer>
    </main>
  )
}
