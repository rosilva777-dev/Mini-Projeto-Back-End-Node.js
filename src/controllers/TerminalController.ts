import { PokeApiService } from "../services/PokeApiService.js";
import { BoxService } from "../services/BoxService.js";
import { formatPokemon } from "../utils/textFormatters.js";

export class TerminalController {
  constructor(
    private readonly apiService: PokeApiService,
    private readonly boxService: BoxService
  ) {}

  async buscarEAdicionar(nome: string): Promise<void> {
    const pokemon =
      await this.apiService.buscarPokemon(nome);

    if (!pokemon) {
      return;
    }

    console.log(formatPokemon(pokemon));

    await this.boxService.adicionar(pokemon);
  }

  async listarCatalogo(): Promise<void> {
    const lista = await this.boxService.listar();

    if (lista.length === 0) {
      console.log("[AVISO] Catálogo vazio.");
      return;
    }

    lista.forEach((pokemon) => {
      console.log(
        `#${pokemon.id} - ${pokemon.nome} | Tipos: ${pokemon.tipos.join(
          ", "
        )}`
      );
    });
  }

  async removerPokemon(id: number): Promise<void> {
    await this.boxService.remover(id);
  }
}

