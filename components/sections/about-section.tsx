export function AboutSection() {
  return (
    <section id="sobre" className="py-16 md:py-24 border-b">
      <div className="container">
        <div className="flex flex-col gap-8">
          <div className="text-center max-w-[900px] mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">Sobre a VHX Tech</h2>
            <p className="text-lg text-muted-foreground mb-4">
              A VHX Tech é uma empresa de tecnologia focada no desenvolvimento de soluções digitais sob medida, atuando
              desde a concepção até a entrega de sistemas robustos, escaláveis e alinhados aos objetivos de negócio.
            </p>
            <p className="text-lg text-muted-foreground mb-4">
              Nossa missão é transformar ideias em soluções tecnológicas eficientes, conectando estratégia com execução
              e aproximando empresas do seu potencial digital máximo.
            </p>
            <p className="text-lg text-muted-foreground">
              Acreditamos que a tecnologia deve ser clara, útil e escalável — e é isso que oferecemos.
            </p>
          </div>

          <div className="mt-12">
            <h3 className="text-2xl font-bold text-center mb-8">Como Trabalhamos</h3>

            <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
              <div className="flex flex-col gap-3 p-6 rounded-lg border bg-card">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mb-2">
                  <span className="text-xl font-bold text-primary">1</span>
                </div>
                <h4 className="text-xl font-semibold">Análise e Planejamento</h4>
                <p className="text-muted-foreground">
                  Compreendemos profundamente o seu negócio, identificamos necessidades e desenhamos a solução ideal.
                </p>
              </div>

              <div className="flex flex-col gap-3 p-6 rounded-lg border bg-card">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mb-2">
                  <span className="text-xl font-bold text-primary">2</span>
                </div>
                <h4 className="text-xl font-semibold">Desenvolvimento Ágil</h4>
                <p className="text-muted-foreground">
                  Executamos com metodologia ágil, entregas incrementais e comunicação constante durante todo o projeto.
                </p>
              </div>

              <div className="flex flex-col gap-3 p-6 rounded-lg border bg-card">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mb-2">
                  <span className="text-xl font-bold text-primary">3</span>
                </div>
                <h4 className="text-xl font-semibold">Suporte e Evolução</h4>
                <p className="text-muted-foreground">
                  Garantimos suporte técnico contínuo e acompanhamos a evolução da solução conforme seu negócio cresce.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
