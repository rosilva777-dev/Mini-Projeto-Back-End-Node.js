import { promises as fs } from "fs";
import { Pokemon } from "../models/Pokemon.js";

export class BoxService {
  constructor(private readonly filePath: string) {}

  async listar(): Promise<Pokemon[]> {
    const data = await fs.readFile(this.filePath, "utf-8");
    return JSON.parse(data);
  }

  async salvar(lista: Pokemon[]): Promise<void> {
    await fs.writeFile(
      this.filePath,
      JSON.stringify(lista, null, 2)
    );
  }

  async adicionar(pokemon: Pokemon): Promise<void> {
    const lista = await this.listar();

    const existe = lista.some(
      (item) => item.id === pokemon.id
    );

    if (existe) {
      console.log(
        `[AVISO] ${pokemon.nome} já está no catálogo.`
      );
      return;
    }

    lista.push(pokemon);

    await this.salvar(lista);

    console.log(
      `[OK] ${pokemon.nome} adicionado ao catálogo.`
    );
  }

  async remover(id: number): Promise<void> {
    const lista = await this.listar();

    const existe = lista.some(
      (pokemon) => pokemon.id === id
    );

    if (!existe) {
      console.log(
        "[AVISO] Nenhum Pokémon encontrado com esse ID."
      );
      return;
    }

    const novaLista = lista.filter(
      (pokemon) => pokemon.id !== id
    );

    await this.salvar(novaLista);

    console.log("[OK] Pokémon removido do catálogo.");
  }
}