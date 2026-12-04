"use client";
import { useState } from "react";
import Link from "next/link";
import { calcularForcaSenha } from "@/lib/senha.mjs";
import { Container, Card, Icon, field, button } from "./ui";
import { assetPath } from "@/lib/basePath";
const campos = [
  ["nome","Nome","text","given-name","fa-user","Ex.: Fulano"],
  ["sobrenome","Sobrenome","text","family-name","fa-user","Ex.: da Silva"],
  ["usuario","Usuário","text","username","fa-at","Mínimo de 4 caracteres"],
  ["email","E-mail","email","email","fa-envelope","Ex.: voce@email.com"],
  ["nascimento","Data de nascimento","date","bday","fa-calendar",""],
  ["senha","Senha","password","new-password","fa-lock","Mínimo de 8 caracteres"]
];
export default function Cadastro() {
  const [dados,setDados] = useState({});
  const [erros,setErros] = useState({});
  const [mostrar,setMostrar] = useState(false);
  const [ok,setOk] = useState(false);
  const senha = dados.senha || "";
  const forca = calcularForcaSenha(senha);
  const regras = [["8 caracteres",senha.length>=8],["Letra minúscula",/[a-z]/.test(senha)],["Letra maiúscula",/[A-Z]/.test(senha)],["Número",/[0-9]/.test(senha)],["Caractere especial",/[\p{P}\p{S}]/u.test(senha)]];
  function submit(e) {
    e.preventDefault();
    const err = {};
    for (const [id] of campos) if(!dados[id]?.trim()) err[id] = "Preencha este campo.";
    if ((dados.usuario||"").trim().length<4) err.usuario = "Mínimo de 4 caracteres.";
    if (!forca.valida) err.senha = "A senha deve cumprir todos os requisitos.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(dados.email||"")) err.email = "Informe um e-mail válido.";
    if (dados.nascimento && new Date(dados.nascimento+"T00:00:00")>new Date()) err.nascimento = "A data não pode ser futura.";
    setErros(err);
    if (!Object.keys(err).length) {setOk(true);setDados({});setMostrar(false);}
  }
  return <main className="bg-happy-graphite">
    <img src={assetPath("/assets/images/pexels-rdne-7915216.jpg")} alt="Pessoa utilizando computador" className="h-48 w-full object-cover sm:h-64"/>
    <Container className="py-10 lg:py-14"><Card className="mx-auto max-w-2xl border-t-4 border-t-happy-red sm:p-10">
      <h1 className="text-center text-3xl font-bold text-happy-accent">Crie sua Conta</h1><p className="mb-8 mt-2 text-center text-happy-muted">Faça parte da comunidade Happy Games</p>
      {ok ? <div role="status" className="space-y-4 text-center"><Icon name="fa-solid fa-circle-check" className="text-4xl text-green-400"/><p>Cadastro validado com sucesso! Nenhum dado foi armazenado.</p><Link href="/feedback" className={button}>Continuar</Link></div> : <form noValidate onSubmit={submit} className="grid gap-5 sm:grid-cols-2">
        {campos.map(([id,label,type,auto,icon,placeholder])=><div key={id} className={id === "senha" || id === "nascimento" ? "sm:col-span-2" : ""}>
          <label htmlFor={id} className="mb-2 block font-semibold">{label}</label>
          <div className="relative"><Icon name={`fa-solid ${icon}`} className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-happy-muted"/>
            <input id={id} type={id === "senha" && mostrar ? "text" : type} autoComplete={auto} placeholder={placeholder} required value={dados[id]||""} onChange={e=>{setDados({...dados,[id]:e.target.value});setErros({...erros,[id]:undefined})}} aria-invalid={!!erros[id]} aria-describedby={erros[id]?`${id}-erro`:id==="senha"?"senha-regras":undefined} className={`${field} pl-12 ${id==="senha"?"pr-12":"pr-4"} ${erros[id]?"border-happy-accent":""}`}/>
            {id === "senha" && <button type="button" aria-label={mostrar?"Ocultar senha":"Mostrar senha"} onClick={()=>setMostrar(!mostrar)} className="absolute right-4 top-1/2 -translate-y-1/2 text-happy-muted"><Icon name={mostrar?"fa-solid fa-eye-slash":"fa-solid fa-eye"}/></button>}
          </div>
          {erros[id]&&<p id={`${id}-erro`} role="alert" className="mt-1 text-sm text-happy-accent">{erros[id]}</p>}
          {id === "senha" && <div id="senha-regras" className="mt-4"><div className="h-2 overflow-hidden rounded-full bg-happy-dark" role="progressbar" aria-label="Força da senha" aria-valuenow={forca.pontos} aria-valuemin={0} aria-valuemax={100}><div className={`h-full rounded-full ${forca.valida?"bg-green-500":"bg-happy-red"}`} style={{width:`${forca.pontos}%`}}/></div><p className="my-2 text-sm text-happy-muted">{forca.rotulo}</p><ul className="grid gap-2 sm:grid-cols-2">{regras.map(([r,v])=><li key={r} className={`text-sm ${v?"text-green-400":"text-happy-muted"}`}><span className="mr-2">{v?"✓":"○"}</span>{r}</li>)}</ul></div>}
        </div>)}
        <button className={`${button} mt-2 sm:col-span-2`}>Criar Conta →</button><p className="text-center text-sm text-happy-muted sm:col-span-2">Cadastro demonstrativo, sem armazenamento de credenciais.</p>
      </form>}
    </Card></Container>
  </main>;
}
