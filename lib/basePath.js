// Prefixo público definido em next.config.mjs a partir de `basePath`.
// Vazio quando o site é servido na raiz (ex.: outro ambiente local).
export const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";

// Monta o caminho de um recurso de `public/` respeitando o basePath.
export function assetPath(path) {
  const normalized = path.startsWith("/") ? path : `/${path}`;
  return `${basePath}${normalized}`;
}
