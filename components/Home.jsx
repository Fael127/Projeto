import SteamSearch from "./SteamSearch";
import { Container, Hero, Card, Icon } from "./ui";
import { assetPath } from "@/lib/basePath";

const mercado = [["Players", "Estima-se que 3.6 bilhões de pessoas joguem qualquer tipo de jogo virtual anualmente [1]"], ["Plataformas", "Somente na plataforma mobile contamos com mais de 3 bilhões de jogadores ativos, contendo um market share de 55% e uma receita anual estimada de $103 bilhões de doláres [1]"], 
                ["Faixa Etária", "Em 2025 a faixa etária predominante em jogos, surpreendentemente, foi a de 50+, alcançando a incrível marca de 30% do público gamer [1]"]];
const proposta = ["Quem nunca quis saber mais sobre seu histórico dentro de algum jogo? Pesquisar partidas, rever jogadas, acompanhar seu desempenho e, principalmente, ter um lugar para compartilhar seus melhores momentos?", 
                  "Apresentamos hoje uma plataforma pensada não apenas para o player casual, que gostaria de consultar seu histórico, rever partidas e compartilhar suas jogadas, mas também para o player competitivo — o famoso tryhard — que busca melhorar constantemente, conquistar reconhecimento e ganhar visibilidade dentro da comunidade.",  
                  "A proposta é oferecer um espaço onde cada jogador possa registrar sua trajetória, acompanhar sua evolução e mostrar suas habilidades de forma clara e organizada. Mais do que apenas visualizar estatísticas, queremos criar uma comunidade onde boas jogadas, dedicação e desempenho possam ser reconhecidos.", 
                  "Seja você um player casual ou competitivo, nosso objetivo é proporcionar um espaço onde suas conquistas tenham visibilidade e onde cada jogador possa encontrar seu próprio destaque."];

export default function Home() {
  return <main>
    <Hero image="pexels-rdne-7915216.jpg" tall>
      <h1 className="mx-auto max-w-5xl text-4xl font-semibold leading-tight sm:text-5xl lg:text-6xl">VEJA SUAS <span className="text-happy-accent">ESTATÍSTICAS</span> A QUALQUER HORA</h1>
      <p className="mx-auto mt-5 max-w-3xl text-lg text-zinc-300 sm:text-xl">O melhor tracker em desenvolvimento da FIAP. Rastreie e reveja seus insights, partidas e highlights a qualquer momento.</p>
      <SteamSearch />
    </Hero>
    <section className="bg-happy-graphite py-12">
      <Container className="grid gap-6 md:grid-cols-3">
        {mercado.map(([titulo, texto], i) => <Card key={titulo} className="text-center">
          <Icon name={["fa-solid fa-users","fa-solid fa-gamepad","fa-solid fa-person"][i]} className="mb-4 text-3xl text-happy-accent" />
          <h2 className="mb-3 text-2xl font-bold">{titulo}</h2><p className="text-happy-muted">{texto}</p>
        </Card>)}
      </Container>
    </section>
    <section className="py-12 lg:py-20">
      <Container className="grid items-center gap-8 lg:grid-cols-2 lg:gap-12">
        <img src={assetPath("/assets/images/pexels-eren-li-7241439.jpg")} alt="Jogador no computador" className="w-full rounded-xl object-cover" />
        <div className="space-y-4 text-zinc-300">
          <h2 className="text-3xl font-bold text-white">Mais do que apenas um <span className="text-happy-accent">tracker</span>?</h2>
          {proposta.map(texto => <p key={texto}>{texto}</p>)}
        </div>
      </Container>
    </section>
  </main>;
}
