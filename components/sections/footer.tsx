import { Github, Linkedin, Instagram } from "lucide-react"
import Image from "next/image"
import Link from "next/link"

export function Footer() {
  return (
    <footer className="border-t py-8 md:py-12">
      <div className="container">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          <Link href="/" className="flex items-center gap-2">
            <Image src="/vhx-logo.svg" alt="VHX Tech" width={140} height={40} className="h-8 w-auto" />
          </Link>
          <div className="flex items-center gap-4">
            <a
              href="#"
              className="w-10 h-10 rounded-full bg-muted flex items-center justify-center hover:bg-muted/80 transition-colors"
              aria-label="Github"
            >
              <Github className="h-5 w-5" />
            </a>
            <a
              href="#"
              className="w-10 h-10 rounded-full bg-muted flex items-center justify-center hover:bg-muted/80 transition-colors"
              aria-label="LinkedIn"
            >
              <Linkedin className="h-5 w-5" />
            </a>
            <a
              href="#"
              className="w-10 h-10 rounded-full bg-muted flex items-center justify-center hover:bg-muted/80 transition-colors"
              aria-label="Instagram"
            >
              <Instagram className="h-5 w-5" />
            </a>
          </div>
          <div className="text-center md:text-right text-sm text-muted-foreground">
            <p className="font-medium">© VHX Tech – Tecnologia com propósito.</p>
            <p className="mt-1">Todos os direitos reservados.</p>
            <p className="mt-2">contato@vhxtech.com.br | (11) 99999-9999</p>
          </div>
        </div>
      </div>
    </footer>
  )
}
