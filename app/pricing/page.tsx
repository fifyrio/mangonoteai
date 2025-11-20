import { Check, Star } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

export default function PricingPage() {
  const features = [
    "Unlimited note generations",
    "Unlimited audio or phone calls",
    "Unlimited podcasts and youtube videos",
    "Unlimited quiz and flashcards",
    "Support for 100+ languages",
    "Best-in-class Transcription and Summarization",
    "Customer support 24/7",
    "Priority Access to new features",
  ]

  return (
    <div className="min-h-screen bg-notebook py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto space-y-12">
        <div className="text-center space-y-4">
          <h1 className="text-4xl font-bold tracking-tight text-gray-900 sm:text-5xl">Upgrade your learning journey</h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Unlock unlimited potential with MangoNote AI Pro. Choose the plan that fits your study style.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {/* Monthly Plan */}
          <Card className="border-2 hover:border-primary/50 transition-colors relative flex flex-col">
            <CardHeader>
              <CardTitle className="text-2xl">Monthly</CardTitle>
              <CardDescription>Flexible learning, cancel anytime</CardDescription>
            </CardHeader>
            <CardContent className="flex-1">
              <div className="flex items-baseline gap-1 mb-6">
                <span className="text-4xl font-bold">$12.99</span>
                <span className="text-gray-500">/month</span>
              </div>
              <ul className="space-y-3">
                <li className="flex items-center gap-2 text-sm text-gray-600">
                  <Check className="h-4 w-4 text-primary" />
                  <span>Everything in free plan</span>
                </li>
                {features.slice(0, 4).map((feature, i) => (
                  <li key={i} className="flex items-center gap-2 text-sm text-gray-600">
                    <Check className="h-4 w-4 text-primary" />
                    <span>{feature}</span>
                  </li>
                ))}
                <li className="flex items-center gap-2 text-sm text-gray-600">
                  <Check className="h-4 w-4 text-primary" />
                  <span>And more...</span>
                </li>
              </ul>
            </CardContent>
            <CardFooter>
              <Button variant="outline" className="w-full text-lg h-12 bg-transparent">
                Get Monthly
              </Button>
            </CardFooter>
          </Card>

          {/* Yearly Plan - Highlighted */}
          <Card className="border-2 border-primary shadow-lg relative flex flex-col bg-white/50 backdrop-blur-sm">
            <div className="absolute -top-4 left-1/2 -translate-x-1/2">
              <Badge className="bg-primary text-white px-4 py-1 text-sm font-medium hover:bg-primary/90">
                Best Value
              </Badge>
            </div>
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle className="text-2xl text-primary">Yearly</CardTitle>
                <Star className="h-6 w-6 text-primary fill-primary" />
              </div>
              <CardDescription>Save 54% with annual billing</CardDescription>
            </CardHeader>
            <CardContent className="flex-1">
              <div className="flex items-baseline gap-1 mb-2">
                <span className="text-5xl font-bold text-gray-900">$5.99</span>
                <span className="text-gray-500">/month</span>
              </div>
              <p className="text-sm text-gray-500 mb-6">Billed as $71.88 per year</p>

              <ul className="space-y-3">
                <li className="flex items-center gap-2 text-sm font-medium">
                  <div className="h-5 w-5 rounded-full bg-primary/10 flex items-center justify-center">
                    <Check className="h-3 w-3 text-primary" />
                  </div>
                  <span>Everything in free plan</span>
                </li>
                {features.map((feature, i) => (
                  <li key={i} className="flex items-center gap-2 text-sm text-gray-700">
                    <div className="h-5 w-5 rounded-full bg-primary/10 flex items-center justify-center">
                      <Check className="h-3 w-3 text-primary" />
                    </div>
                    <span>{feature}</span>
                  </li>
                ))}
                <li className="flex items-center gap-2 text-sm text-gray-700">
                  <div className="h-5 w-5 rounded-full bg-primary/10 flex items-center justify-center">
                    <Check className="h-3 w-3 text-primary" />
                  </div>
                  <span>And more...</span>
                </li>
              </ul>
            </CardContent>
            <CardFooter>
              <Button className="w-full text-lg h-12 bg-primary hover:bg-primary/90 text-white shadow-md hover:shadow-lg transition-all">
                Get Yearly Plan
              </Button>
            </CardFooter>
          </Card>
        </div>

        <div className="text-center pt-8 border-t border-gray-200">
          <p className="text-gray-500 text-sm">Secure payment powered by Stripe. 30-day money-back guarantee.</p>
        </div>
      </div>
    </div>
  )
}
