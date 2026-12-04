import { Card, Heading, Icon, Stats } from "./ui";
const grupos = [
 ["Mouse","fa-computer-mouse",[["Mouse","Logitech G PRO"],["DPI","800"],["Sensibilidade","1,10"],["Polling rate","4.000 Hz"]]],
 ["Vídeo","fa-display",[["Resolução","1920x1080"],["Proporção","16:9"],["Taxa de atualização","240 Hz"],["Qualidade","Baixa"],["VSync","Desligado"]]],
 ["Periféricos","fa-headset",[["Monitor","BenQ Zowie"],["Teclado","Wooting 60HE+"],["Headset","G PRO X 2 LIGHTSPEED"],["Mousepad","Vortex Zero XL"],["Cadeira","Cougar Armor Titan Pro"]]],
 ["Mira","fa-plus",[["Estilo","Ponto + linhas curtas"],["Tamanho","2 px"],["Cor","Vermelho"],["Código","TRK-880-CS2"]]]
];
export default function Configuracoes(){return <section id="configuracoes" className="scroll-mt-6"><Heading eyebrow="SETUP DO JOGADOR">Configurações do jogo — k1Ng</Heading><div className="grid gap-6 md:grid-cols-2">{grupos.map(([titulo,icon,rows])=><Card key={titulo}><h3 className="mb-4 flex items-center gap-3 text-xl font-bold"><Icon name={`fa-solid ${icon}`} className="text-happy-accent"/>{titulo}</h3>{titulo==="Mira"&&<div className="mb-4 flex h-24 items-center justify-center rounded-lg bg-happy-dark text-3xl text-happy-accent">+</div>}<Stats rows={rows}/></Card>)}</div></section>;}
