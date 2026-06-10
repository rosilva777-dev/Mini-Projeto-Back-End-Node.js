import axios from "axios";
import { Pokemon } from "../models/Pokemon";

export async function getPokemon(
    nameOrId: string
): Promise<Pokemon> {

    const response = await axios.get(
        `https://pokeapi.co/api/v2/pokemon/${nameOrId.toLowerCase()}`
    );

    const data = response.data;

    return {
        id: data.id,
        name: data.name,
        height: data.height,
        weight: data.weight,
        types: data.types.map(
            (t: any) => t.type.name
        )
    };
}

import { Pokemon, PokemonApiResponse } from "../models/Pokemon.js";
import { APIError } from "../models/CustomErrors.js";

export class PokeApiService {
  async buscarPokemon(nomeOuId: string): Promise<Pokemon | null> {
    try {
      const response = await fetch(
        `https://pokeapi.co/api/v2/pokemon/${nomeOuId.toLowerCase()}`
      );

      if (!response.ok) {
        throw new APIError("Pokémon não encontrado.");
      }

      const data: PokemonApiResponse = await response.json();

      const hp =
        data.stats.find((s) => s.stat.name === "hp")?.base_stat ?? 0;

      const ataque =
        data.stats.find((s) => s.stat.name === "attack")?.base_stat ?? 0;

      const defesa =
        data.stats.find((s) => s.stat.name === "defense")?.base_stat ?? 0;

      return {
        id: data.id,
        nome: data.name,
        tipos: data.types.map((t) => t.type.name),
        altura: data.height,
        peso: data.weight,
        hp,
        ataque,
        defesa
      };
    } catch (error) {
      console.log("[ERRO] Pokémon não encontrado.");
      return null;
    }
  }
}