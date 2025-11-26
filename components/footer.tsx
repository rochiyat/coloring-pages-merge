import { Layers } from "lucide-react"

export default function Footer() {
  return (
    <footer className="border-t border-border py-12">
      <div className="max-w-7xl mx-auto px-4 md:px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-2">
            <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-primary">
              <Layers className="w-4 h-4 text-primary-foreground" />
            </div>
            <span className="text-lg font-bold">ColorMerge</span>
          </div>

          <p className="text-sm text-muted-foreground">Built with care for educators and creators worldwide.</p>

          <p className="text-sm text-muted-foreground">© {new Date().getFullYear()} ColorMerge. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}
