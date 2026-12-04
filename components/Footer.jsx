import Link from "next/link";
import { Container, Icon } from "./ui";

export default function Footer() {
  return <footer className="border-t border-happy-border bg-happy-graphite text-happy-muted">
    <Container className="py-10">
      <div className="grid gap-8 text-center md:grid-cols-3">
        <section>
          <h2 className="mb-3 text-xl font-bold text-white">HappyGame</h2>
          <p>Plataforma protótipo para acompanhar perfis, jogos e estatísticas. Projeto acadêmico desenvolvido com foco em organização, consistência e responsividade.</p>
          <p className="mt-3">Fontes: <a className="text-happy-accent hover:underline" href="https://icon-era.com/statistics/video-game-statistics/" target="_blank" rel="noreferrer">IconEra [1]</a> · <a className="text-happy-accent hover:underline" href="https://www.pexels.com/pt-br/" target="_blank" rel="noreferrer">Pexels [2]</a></p>
        </section>
        <section>
          <h2 className="mb-3 text-xl font-bold text-white">Suporte</h2>
          <ul className="space-y-3">
            {[["fa-circle-question","Central de ajuda"],["fa-envelope","Contato"],["fa-headset","Suporte"]].map(([icon,label]) => <li key={label}><Link href="/feedback" className="hover:text-white"><Icon name={`fa-solid ${icon}`} className="mr-2" />{label}</Link></li>)}
          </ul>
        </section>
        <section>
          <h2 className="mb-3 text-xl font-bold text-white">Redes sociais</h2>
          <ul className="space-y-3">
            {[["instagram","Instagram"],["x-twitter","X"],["youtube","YouTube"],["discord","Discord"]].map(([icon,label]) => <li key={label}><Icon name={`fa-brands fa-${icon}`} className="mr-2" />{label}</li>)}
          </ul>
          <p className="mt-3 text-xs">Perfis oficiais ainda não cadastrados.</p>
        </section>
      </div>
      <div className="mt-8 space-y-1 border-t border-happy-border pt-6 text-center text-sm">
        <p>© 2026 HappyGame. Todos os direitos reservados.</p>
        <p>Desenvolvido por: Felipe Ercego, Rafael Silva e Thales Ribeiro</p>
      </div>
    </Container>
  </footer>;
}
