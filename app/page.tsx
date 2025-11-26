import ImageMerger from "@/components/image-merger"
import Header from "@/components/header"
import Hero from "@/components/hero"
import Features from "@/components/features"
import Footer from "@/components/footer"

export default function Page() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <Hero />
      <ImageMerger />
      <Features />
      <Footer />
    </div>
  )
}
