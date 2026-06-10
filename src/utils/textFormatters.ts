import { Pokemon } from "../models/Pokemon.js";

export const formatPokemon = (pokemon: Pokemon): string => {
  return `
#${pokemon.id} - ${pokemon.nome}
Tipos: ${pokemon.tipos.join(", ")}
Altura: ${pokemon.altura}
Peso: ${pokemon.peso}
HP: ${pokemon.hp}
Ataque: ${pokemon.ataque}
Defesa: ${pokemon.defesa}
`;
};

