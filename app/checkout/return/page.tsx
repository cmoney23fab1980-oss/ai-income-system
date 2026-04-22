"use client"

import { Suspense, useEffect, useState } from "react"
import { useSearchParams } from "next/navigation"
import Link from "next/link"
import { CheckCircle2, XCircle, Loader2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

function ReturnContent() {
  const searchParams = useSearchParams()
  const sessionId = searchParams.get("session_id")
  const [status, setStatus] = useState<"loading" | "success" | "failed">("loading")

  useEffect(() => {
    if (!sessionId) {
      setStatus("failed")
      return
    }

    async function checkSession() {
      try {
        const response = await fetch(`/api/checkout/session?session_id=${sessionId}`)
        const data = await response.json()
        
        if (data.status === "complete") {
          setStatus("success")
        } else {
          setStatus("failed")
        }
      } catch {
        setStatus("failed")
      }
    }

    checkSession()
  }, [sessionId])

  return (
    <Card className="w-full max-w-md">
      <CardHeader className="text-center">
        {status === "loading" && (
          <>
            <Loader2 className="h-12 w-12 mx-auto text-primary animate-spin" />
            <CardTitle className="mt-4">Processing...</CardTitle>
            <CardDescription>Please wait while we confirm your payment.</CardDescription>
          </>
        )}
        {status === "success" && (
          <>
            <CheckCircle2 className="h-12 w-12 mx-auto text-primary" />
            <CardTitle className="mt-4">Payment Successful!</CardTitle>
            <CardDescription>Welcome to the CMONEY AI Income System</CardDescription>
          </>
        )}
        {status === "failed" && (
          <>
            <XCircle className="h-12 w-12 mx-auto text-destructive" />
            <CardTitle className="mt-4">Payment Failed</CardTitle>
            <CardDescription>Something went wrong with your payment.</CardDescription>
          </>
        )}
      </CardHeader>
      <CardContent className="text-center space-y-4">
        {status === "success" && (
          <>
            <p className="text-muted-foreground">
              Check your email for access instructions and next steps to get started.
            </p>
            <Button asChild className="w-full">
              <Link href="/">Return Home</Link>
            </Button>
          </>
        )}
        {status === "failed" && (
          <>
            <p className="text-muted-foreground">
              Please try again or contact support if the issue persists.
            </p>
            <Button asChild className="w-full">
              <Link href="/checkout">Try Again</Link>
            </Button>
          </>
        )}
      </CardContent>
    </Card>
  )
}

function LoadingFallback() {
  return (
    <Card className="w-full max-w-md">
      <CardHeader className="text-center">
        <Loader2 className="h-12 w-12 mx-auto text-primary animate-spin" />
        <CardTitle className="mt-4">Loading...</CardTitle>
        <CardDescription>Please wait.</CardDescription>
      </CardHeader>
    </Card>
  )
}

export default function ReturnPage() {
  return (
    <main className="min-h-screen bg-background flex items-center justify-center p-4">
      <Suspense fallback={<LoadingFallback />}>
        <ReturnContent />
      </Suspense>
    </main>
  )
}
