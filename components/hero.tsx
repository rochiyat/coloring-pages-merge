"use client"

import { ArrowRight, Sparkles } from "lucide-react"
import { Button } from "@/components/ui/button"

export default function Hero() {
  const scrollToTool = () => {
    document.getElementById("tool")?.scrollIntoView({ behavior: "smooth" })
  }

  return (
    <section className="relative overflow-hidden py-20 md:py-32">
      <div className="max-w-7xl mx-auto px-4 md:px-6">
        <div className="flex flex-col items-center text-center max-w-4xl mx-auto">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/10 text-accent mb-8">
            <Sparkles className="w-4 h-4" />
            <span className="text-sm font-medium">Free to use, no signup required</span>
          </div>

          {/* Headline */}
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight text-balance mb-6">
            Merge coloring pages
            <br />
            <span className="text-muted-foreground">with reference images</span>
          </h1>

          {/* Subheadline */}
          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mb-10 text-pretty">
            Create beautiful coloring worksheets with color reference guides. Perfect for teachers, parents, and
            educational content creators.
          </p>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row gap-4">
            <Button onClick={scrollToTool} size="lg" className="rounded-full px-8 text-base">
              Start merging
              <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
            <Button
              onClick={scrollToTool}
              variant="outline"
              size="lg"
              className="rounded-full px-8 text-base bg-transparent"
            >
              See how it works
            </Button>
          </div>

          {/* Trust indicators */}
          <p className="mt-12 text-sm text-muted-foreground">
            Trusted by <span className="font-semibold text-foreground">10,000+</span> educators worldwide
          </p>
        </div>
      </div>

      {/* Background decoration */}
      <div className="absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-accent/5 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-accent/5 rounded-full blur-3xl" />
      </div>
    </section>
  )
}
