import { Zap, Download, Settings2, ImageIcon, Shield, Palette } from "lucide-react"

const features = [
  {
    icon: Zap,
    title: "Instant Processing",
    description: "Merge images in seconds with our optimized browser-based engine. No uploads to servers.",
  },
  {
    icon: Settings2,
    title: "Flexible Sizing",
    description: "Choose from A4, original size, or custom dimensions to fit your exact needs.",
  },
  {
    icon: ImageIcon,
    title: "Position Control",
    description: "Place your reference image in any corner or center position with precision.",
  },
  {
    icon: Download,
    title: "Multiple Formats",
    description: "Export your merged images as PNG, JPEG, or JPG in high quality.",
  },
  {
    icon: Shield,
    title: "100% Private",
    description: "All processing happens in your browser. Your images never leave your device.",
  },
  {
    icon: Palette,
    title: "Perfect for Education",
    description: "Create professional coloring worksheets with color guides for students.",
  },
]

export default function Features() {
  return (
    <section id="features" className="py-20 md:py-32 bg-secondary/30">
      <div className="max-w-7xl mx-auto px-4 md:px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-4">Everything you need</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Powerful features designed to make your workflow seamless and efficient.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="group p-6 rounded-2xl bg-card border border-border hover:border-accent/50 hover:shadow-lg transition-all duration-300"
            >
              <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center mb-4 group-hover:bg-accent/20 transition-colors">
                <feature.icon className="w-6 h-6 text-accent" />
              </div>
              <h3 className="text-lg font-semibold mb-2">{feature.title}</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
