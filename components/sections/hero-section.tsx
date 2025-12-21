import { Button } from "@/components/ui/button"
import { MessageSquare } from "lucide-react"
import { NeuralBackground } from "@/components/ui/neural-background"
import { SystemArchitectureVisual } from "@/components/ui/system-architecture-visual"

export function HeroSection() {
  return (
    <section className="relative py-20 md:py-32 overflow-hidden border-b">
      <NeuralBackground />
      <div className="container relative z-10">
        <div className="grid gap-8 lg:grid-cols-2 items-center">
          <div className="flex flex-col gap-4">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-balance">
              Tecnologia sob medida para transformar seu negócio
            </h1>
            <p className="text-lg text-muted-foreground max-w-[600px] text-pretty">
              Desenvolvemos sistemas, aplicações e soluções digitais sob medida, focadas em eficiência operacional,
              automação de processos e crescimento sustentável para empresas.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 mt-4">
              <Button size="lg">Solicite um orçamento</Button>
              <Button variant="outline" size="lg">
                <MessageSquare className="mr-2 h-4 w-4" />
                Fale no WhatsApp
              </Button>
            </div>
          </div>
          <div className="hidden lg:flex justify-end">
            <div className="relative w-[480px] h-[380px]">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-primary/5 to-transparent rounded-2xl border border-primary/20"></div>
              <div className="absolute inset-0 p-6 flex items-center justify-center">
                <SystemArchitectureVisual />
              </div>
              <div className="absolute top-4 left-4 px-3 py-1.5 bg-primary/10 backdrop-blur-sm rounded-full border border-primary/20">
                <span className="text-xs font-medium text-primary">Soluções Escaláveis</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
