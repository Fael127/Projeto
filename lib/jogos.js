export const jogosMenu = [
  ["Counter-Strike 2", "fa-solid fa-crosshairs"],
  ["Fortnite", "fa-solid fa-gamepad"],
  ["Rocket League", "fa-solid fa-car"],
  ["Valorant", "fa-solid fa-bullseye"],
  ["League of Legends", "fa-solid fa-chess-knight"],
  ["Rainbow Six Siege", "fa-solid fa-shield-halved"],
  ["Warzone", "fa-solid fa-person-military-rifle"]
];
export function iconeJogo(nome) {
  return jogosMenu.find(([jogo]) => jogo === nome)?.[1] || "fa-solid fa-gamepad";
}
