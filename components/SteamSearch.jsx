"use client";
import { field, button } from "./ui";
import {useState} from "react";import Link from "next/link";
export default function SteamSearch(){const [value,setValue]=useState("");const [msg,setMsg]=useState("");const [valid,setValid]=useState(false);function submit(e){e.preventDefault();const t=value.trim();let ok=/^\d{17}$/.test(t)||(!/^\d+$/.test(t)&&/^[a-zA-Z0-9_.-]{3,32}$/.test(t));try{const u=new URL(t.startsWith('http')?t:'https://'+t);if(['steamcommunity.com','www.steamcommunity.com'].includes(u.hostname)&&/^\/(id|profiles)\/[^/]+/.test(u.pathname))ok=true;}catch{}setValid(ok);setMsg(ok?'Perfil reconhecido. A consulta disponível nesta versão utiliza dados demonstrativos.':'Informe uma SteamID64 de 17 números, URL da Steam ou nome de 3 a 32 caracteres.');}return (
    <form onSubmit={submit} className="mx-auto mt-8 w-full max-w-3xl">
      <div className="flex flex-col gap-3 sm:flex-row">
        <input className={`${field} px-4`} aria-label="Perfil Steam" placeholder="Steam ID, URL ou nome do perfil" value={value} onChange={e=>{setValue(e.target.value);setValid(false);setMsg("")}} />
        <button className={`${button} shrink-0 whitespace-nowrap`}>Checar estatísticas</button>
      </div>
      <p role="status" className="mt-3 text-zinc-200">{msg}</p>
      {valid && <Link href="/tracker" className="text-happy-accent underline">Explorar Tracker demonstrativo</Link>}
    </form>
  );
}
