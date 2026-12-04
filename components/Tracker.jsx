"use client";
import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { Container, Hero, Heading, Card, Stats, DataTable, Icon, field, button, secondary } from "./ui";
import { jogosMenu, iconeJogo } from "@/lib/jogos";
import { assetPath } from "@/lib/basePath";
import Destaque from "./Destaque";
import Configuracoes from "./Configuracoes";
const inicial = { busca: "", jogo: "Todos", rank: "Todos" };

function JogoCard({ jogo }) {
  return <Card><div className="mb-4 flex items-center gap-3"><div className="flex size-12 shrink-0 items-center justify-center rounded-lg bg-happy-dark text-xl text-happy-accent"><Icon name={iconeJogo(jogo.nome)}/></div><div><h3 className="text-xl font-bold text-happy-accent">{jogo.nome}</h3><p className="text-sm text-happy-muted">{jogo.genero}</p></div></div><p className="mb-4 text-zinc-300">{jogo.descricao}</p><Stats rows={jogo.stats}/></Card>;
}
function JogadorCard({ jogador }) {
  return <Card><div className="mb-4 flex items-center gap-3"><div className="flex size-12 shrink-0 items-center justify-center rounded-full bg-red-700 font-bold">{jogador.avatar}</div><div><h3 className="text-xl font-bold">{jogador.nome}</h3><p className="text-happy-muted">{jogador.equipe}</p></div></div><p className="mb-3 text-happy-accent">{jogador.jogo} {jogador.rank && `· ${jogador.rank}`}</p><Stats rows={[["Horas",jogador.horas],["K/D",jogador.kd],["Winrate",jogador.winrate]]}/>{jogador.nome === "k1Ng" && <a href="#destaque-jogador" className="mt-3 inline-block font-bold text-happy-accent">Ver perfil →</a>}</Card>;
}
function Calculadora() {
  const [vitorias,setVitorias] = useState("");
  const [pontos,setPontos] = useState("");
  function calcular(e) {
    e.preventDefault();
    const n = Number(vitorias);
    setPontos(vitorias !== "" && Number.isSafeInteger(n) && n >= 0 ? `P(${n}) = 3 × ${n} + 10 = ${3*n+10} pontos` : "Informe um número inteiro de vitórias válido.");
  }
  return <Card><h2 className="mb-4 text-xl font-bold text-happy-accent">Calculadora de pontuação</h2><form onSubmit={calcular} className="flex flex-col items-stretch gap-3 sm:flex-row sm:items-end"><label className="w-full sm:max-w-xs">Vitórias<input className={`${field} px-4 mt-1`} type="number" min="0" step="1" value={vitorias} onChange={e=>setVitorias(e.target.value)}/></label><button className={button}>Calcular</button></form><p role="status" className="mt-3 text-happy-muted">{pontos}</p></Card>;
}
export default function Tracker() {
  const query = useSearchParams().get("jogo");
  const [dados,setDados] = useState(null);
  const [erro,setErro] = useState("");
  const [tentativa,setTentativa] = useState(0);
  const [filtro,setFiltro] = useState(inicial);
  const [aplicado,setAplicado] = useState(inicial);
  useEffect(()=>{
    const controller = new AbortController();
    async function carregar() {
      try {
        setErro("");
        const resposta = await fetch(assetPath("/dados/tracker.json"), {signal:controller.signal});
        if (!resposta.ok) throw new Error("Falha na requisição");
        setDados(await resposta.json());
      } catch(e) { if(e.name !== "AbortError") setErro("Não foi possível carregar os dados."); }
    }
    carregar();
    return ()=>controller.abort();
  },[tentativa]);
  useEffect(()=>{
    const novo = {...inicial,jogo:query || "Todos"};
    setFiltro(novo); setAplicado(novo);
  },[query]);
  const combina = jogo => aplicado.jogo === "Todos" || jogo === aplicado.jogo;
  const jogos = dados?.jogos.filter(j=>combina(j.nome)) || [];
  const jogadores = dados?.jogadores.filter(j=>combina(j.jogo) && (aplicado.rank === "Todos" || j.rank === aplicado.rank) && `${j.nome} ${j.equipe}`.toLowerCase().includes(aplicado.busca.trim().toLowerCase())) || [];
  const partidas = dados?.partidas.filter(j=>combina(j.jogo)) || [];
  const destaque = jogadores.some(j=>j.nome === "k1Ng");
  function mudar(e) { setFiltro({...filtro,[e.target.name]:e.target.value}); }
  return <main>
    <Hero image="tracker-performance.jpg" eyebrow="HAPPY GAMES TRACKER"><h1 className="text-4xl font-bold sm:text-5xl">Seu desempenho, suas <span className="text-happy-accent">estatísticas</span></h1></Hero>
    {erro || !dados ? <section className="py-14"><Container>
      {erro ? <Card><p role="alert">{erro}</p><button className={`${button} mt-3`} onClick={()=>setTentativa(t=>t+1)}>Tentar novamente</button></Card> : <p role="status">Carregando estatísticas...</p>}
    </Container></section> : <>
      <section className="bg-happy-graphite py-14"><Container>
        <Card><form onSubmit={e=>{e.preventDefault();setAplicado(filtro)}} className="grid items-end gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <label>Jogador ou equipe<input name="busca" className={`${field} px-4 mt-1`} value={filtro.busca} onChange={mudar} placeholder="Buscar jogador"/></label>
          <label>Jogo<select name="jogo" className={`${field} px-4 mt-1`} value={filtro.jogo} onChange={mudar}>{[...new Set(["Todos",...jogosMenu.map(j=>j[0]),filtro.jogo])].map(j=><option key={j}>{j}</option>)}</select></label>
          <label>Rank<select name="rank" className={`${field} px-4 mt-1`} value={filtro.rank} onChange={mudar}>{["Todos",...new Set(dados.jogadores.map(j=>j.rank).filter(Boolean))].map(j=><option key={j}>{j}</option>)}</select></label>
          <div className="flex flex-wrap gap-2"><button className={button}>Filtrar</button><button type="button" className={secondary} onClick={()=>{setFiltro(inicial);setAplicado(inicial)}}>Limpar</button></div>
        </form><p role="status" className="mt-4 text-sm text-happy-muted">Mostrando {jogadores.length} jogadores, {jogos.length} jogos e {partidas.length} partidas.</p></Card>
      </Container></section>
      <section className="py-14"><Container>
        <section id="jogos"><Heading>Jogos em destaque</Heading><div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">{jogos.map(j=><JogoCard key={j.nome} jogo={j}/>)}</div>{!jogos.length&&<p className="text-happy-muted">Nenhum dado demonstrativo disponível para este jogo.</p>}</section>
      </Container></section>
      <section className="bg-happy-graphite py-14"><Container className="space-y-10">
        <section><Heading>Jogadores</Heading><div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">{jogadores.map(j=><JogadorCard key={j.nome} jogador={j}/>)}</div>{!jogadores.length&&<p className="text-happy-muted">Nenhum jogador encontrado.</p>}</section>
        {destaque && <Destaque/>}
      </Container></section>
      <section className="py-14"><Container className="space-y-10">
        <section id="estatisticas"><Heading>Últimas partidas</Heading>{partidas.length ? <DataTable headers={["Jogo","Mapa","Resultado","K/D","Placar","Data"]} rows={partidas.map(j=>j.celulas)}/> : <p className="text-happy-muted">Nenhuma partida disponível.</p>}</section>
        <Calculadora/>
      </Container></section>
      {destaque && <section className="bg-happy-dark py-14"><Container><Configuracoes/></Container></section>}
    </>}
  </main>;
}
