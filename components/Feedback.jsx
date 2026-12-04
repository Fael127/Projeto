import Link from "next/link";
import { Container, Card, Hero, button, secondary, Icon } from "./ui";
export default function Feedback(){
  return <main><Hero image="pexels-rdne-7915216.jpg" eyebrow="HAPPY GAMES"><h1 className="text-4xl font-bold">Tudo pronto para começar?</h1></Hero><Container className="py-14"><Card className="mx-auto max-w-xl text-center"><Icon name="fa-solid fa-gamepad" className="mb-4 text-4xl text-happy-accent"/><h2 className="mb-4 text-2xl font-bold">Explore o Happy Games</h2><p className="text-happy-muted">O cadastro é demonstrativo. Você pode conhecer o Tracker e explorar as estatísticas dos jogos.</p><div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row"><Link href="/tracker" className={button}>Acessar o Tracker</Link><Link href="/" className={secondary}>Voltar ao Home</Link></div></Card></Container></main>;
}
