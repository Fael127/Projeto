import { assetPath } from "@/lib/basePath";

export const field = "w-full min-w-0 rounded-lg border border-zinc-600 bg-happy-dark py-3 text-white focus:border-happy-accent focus:outline-none focus:ring-2 focus:ring-happy-red/40";
export const button = "inline-flex items-center justify-center gap-2 rounded-lg bg-red-700 px-5 py-3 font-bold text-white hover:bg-red-600 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-happy-accent";
export const secondary = "inline-flex items-center justify-center rounded-lg border border-zinc-600 px-5 py-3 font-semibold hover:bg-happy-card transition-colors";

export function Container({ children, className = "" }) {
  return <div className={`mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8 ${className}`}>{children}</div>;
}

export function Icon({ name, className = "" }) {
  return <i aria-hidden="true" className={`${name} ${className}`} />;
}

export function Card({ children, className = "" }) {
  return <article className={`min-w-0 rounded-xl border border-happy-border bg-happy-card p-5 sm:p-6 ${className}`}>{children}</article>;
}

export function Heading({ eyebrow, children }) {
  return <div className="mb-6">
    {eyebrow && <p className="mb-2 text-sm font-bold tracking-widest text-happy-accent">{eyebrow}</p>}
    <h2 className="text-2xl font-bold sm:text-3xl">{children}</h2>
  </div>;
}

export function Hero({ image, eyebrow, children, tall = false }) {
  return <section className={`relative isolate flex items-center overflow-hidden bg-happy-dark ${tall ? "min-h-[65vh] py-20" : "min-h-64 py-16 sm:py-24"}`}>
    <img src={assetPath(`/assets/images/${image}`)} alt="" className="absolute inset-0 -z-20 h-full w-full object-cover" />
    <div className="absolute inset-0 -z-10 bg-black/75" />
    <Container className="text-center">
      {eyebrow && <p className="mb-4 font-bold tracking-widest text-happy-accent">{eyebrow}</p>}
      {children}
    </Container>
  </section>;
}

export function Stats({ rows }) {
  return <dl className="divide-y divide-happy-border">
    {rows.map(([label, value]) => <div key={label} className="flex flex-wrap justify-between gap-x-4 gap-y-1 py-2.5">
      <dt className="text-happy-muted">{label}</dt><dd className="font-semibold text-right">{value}</dd>
    </div>)}
  </dl>;
}

export function DataTable({ headers, rows }) {
  return <div className="overflow-x-auto rounded-xl border border-happy-border">
    <table className="w-full min-w-max text-left text-sm sm:text-base">
      <thead className="bg-red-700 text-white"><tr>{headers.map(h => <th scope="col" key={h} className="px-5 py-4">{h}</th>)}</tr></thead>
      <tbody className="divide-y divide-happy-border">{rows.map((row, i) => <tr key={i} className="bg-happy-card even:bg-happy-graphite hover:bg-zinc-800">
        {row.map((cell, j) => <td key={j} className={`px-5 py-4 ${cell === "Vitória" ? "text-green-400" : cell === "Derrota" ? "text-happy-accent" : ""}`}>{cell}</td>)}
      </tr>)}</tbody>
    </table>
  </div>;
}
