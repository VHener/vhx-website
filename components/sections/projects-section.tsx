import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { ProjectCard } from "@/components/ui/project-card"

const projects = [
  {
    id: 1,
    title: "Sistema de Gestão para Clínicas Médicas",
    description:
      "Sistema desenvolvido sob medida para automatizar agendamentos, prontuários eletrônicos e gestão de pacientes, reduzindo tempo operacional em 60% e eliminando erros de registro.",
    category: "Sistema",
  },
  {
    id: 2,
    title: "Plataforma de Delivery Integrada",
    description:
      "Aplicativo mobile e web que conecta restaurantes a clientes, com gestão de pedidos em tempo real e integração com WhatsApp, aumentando vendas em 40% no primeiro trimestre.",
    category: "Aplicativo",
  },
  {
    id: 3,
    title: "Dashboard de Business Intelligence",
    description:
      "Sistema de análise de dados com indicadores em tempo real para indústrias, facilitando decisões estratégicas baseadas em dados e reduzindo custos operacionais em 25%.",
    category: "Sistema",
  },
  {
    id: 4,
    title: "E-commerce com Gestão Integrada",
    description:
      "Loja virtual completa com controle de estoque, vendas multicanal e integração com marketplaces, automatizando processos e ampliando o alcance de mercado.",
    category: "Sistema",
  },
  {
    id: 5,
    title: "Consultoria em Transformação Digital",
    description:
      "Análise completa de processos empresariais e implementação de soluções tecnológicas integradas, modernizando a operação e preparando a empresa para crescimento escalável.",
    category: "Consultoria",
  },
  {
    id: 6,
    title: "App de Gestão Financeira Empresarial",
    description:
      "Aplicativo para controle financeiro com fluxo de caixa, relatórios gerenciais e análises preditivas, proporcionando visibilidade total sobre a saúde financeira do negócio.",
    category: "Aplicativo",
  },
]

export function ProjectsSection() {
  return (
    <section id="projetos" className="py-16 md:py-24 border-b">
      <div className="container">
        <div className="text-center max-w-[800px] mx-auto mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Nossos Projetos</h2>
          <p className="text-muted-foreground text-lg">
            Conheça soluções que desenvolvemos e os resultados concretos que geramos para nossos clientes.
          </p>
        </div>

        <Tabs defaultValue="todos" className="w-full">
          <div className="flex justify-center mb-8">
            <TabsList>
              <TabsTrigger value="todos">Todos</TabsTrigger>
              <TabsTrigger value="sistemas">Sistemas</TabsTrigger>
              <TabsTrigger value="apps">Aplicativos</TabsTrigger>
              <TabsTrigger value="consultoria">Consultoria</TabsTrigger>
            </TabsList>
          </div>

          <TabsContent value="todos" className="mt-0">
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {projects.map((project) => (
                <ProjectCard key={project.id} {...project} />
              ))}
            </div>
          </TabsContent>

          <TabsContent value="sistemas" className="mt-0">
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {projects
                .filter((p) => p.category === "Sistema")
                .map((project) => (
                  <ProjectCard key={project.id} {...project} />
                ))}
            </div>
          </TabsContent>

          <TabsContent value="apps" className="mt-0">
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {projects
                .filter((p) => p.category === "Aplicativo")
                .map((project) => (
                  <ProjectCard key={project.id} {...project} />
                ))}
            </div>
          </TabsContent>

          <TabsContent value="consultoria" className="mt-0">
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {projects
                .filter((p) => p.category === "Consultoria")
                .map((project) => (
                  <ProjectCard key={project.id} {...project} />
                ))}
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </section>
  )
}
