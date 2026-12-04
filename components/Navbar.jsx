"use client";
import Link from "next/link";
import { useState } from "react";
import { usePathname } from "next/navigation";
import { Container, Icon, button } from "./ui";
import { jogosMenu } from "@/lib/jogos";

const links = [["/", "Home"], ["/tracker", "Tracker"], ["/projeto", "Projeto"], ["/pesquisa", "Pesquisa"]];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const path = usePathname();
  return <header className="bg-happy-dark">
    <Container className="grid grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] items-center gap-2 py-4 xl:flex xl:flex-wrap xl:justify-between xl:gap-4">
      <button type="button" className="justify-self-start rounded-lg border border-happy-border px-3 py-2 xl:hidden" aria-label="Abrir menu de jogos" aria-expanded={open} aria-controls="menu-jogos" onClick={() => setOpen(true)}>
        <Icon name="fa-solid fa-bars" />
      </button>
      <Link href="/" className="justify-self-center text-3xl font-bold text-happy-accent xl:justify-self-auto">Tracker</Link>
      <Link href="/login" className={`${button} max-xl:px-3 max-xl:py-2 max-xl:text-sm order-2 justify-self-end xl:order-3 xl:justify-self-auto`}><Icon name="fa-solid fa-user" /> Login</Link>
      {open && <div className="fixed inset-0 z-40 bg-black/60 xl:hidden" aria-hidden="true" onClick={() => setOpen(false)} />}
      <nav id="menu-jogos" aria-label="Jogos" className={`fixed inset-y-0 left-0 z-50 flex w-72 max-w-[80vw] flex-col gap-2 overflow-y-auto border-r border-happy-border bg-happy-graphite p-4 transition-transform duration-300 ease-out ${open ? "translate-x-0" : "-translate-x-full"} xl:static xl:z-auto xl:order-2 xl:w-auto xl:max-w-none xl:flex-1 xl:translate-x-0 xl:flex-row xl:flex-wrap xl:items-center xl:justify-center xl:gap-2 xl:overflow-visible xl:border-0 xl:bg-transparent xl:p-0`}>
        <div className="mb-2 flex items-center justify-between xl:hidden">
          <p className="text-lg font-bold text-happy-accent">Jogos</p>
          <button type="button" className="flex h-10 w-10 items-center justify-center rounded-lg border border-happy-border text-zinc-300 hover:bg-happy-card hover:text-happy-accent" aria-label="Fechar menu de jogos" onClick={() => setOpen(false)}>
            <Icon name="fa-solid fa-xmark" />
          </button>
        </div>
        {jogosMenu.map(([jogo, icon]) => <Link key={jogo} href={`/tracker?jogo=${encodeURIComponent(jogo)}`} onClick={() => setOpen(false)} className="flex w-full items-center gap-2 rounded-lg px-2.5 py-2 text-sm font-semibold text-zinc-300 hover:bg-happy-card hover:text-happy-accent xl:w-auto">
          <Icon name={icon} className="text-happy-accent" /> {jogo}
        </Link>)}
      </nav>
    </Container>
    <nav aria-label="Navegação principal" className="border-y border-happy-border bg-happy-graphite">
      <Container className="flex flex-wrap justify-center gap-x-5 gap-y-1 py-3 sm:gap-x-8">
        {links.map(([url, label]) => <Link key={url} href={url} aria-current={path === url ? "page" : undefined} className={`border-b-2 px-1 py-1 font-semibold ${path === url ? "border-happy-red text-happy-accent" : "border-transparent text-zinc-200 hover:text-happy-accent"}`}>{label}</Link>)}
      </Container>
    </nav>
  </header>;
}
