import { Pokemon } from "../models/Pokemon";
import { readFile, writeFile } from "../utils/fileHelper";

const FILE_PATH =
    "./src/data/catalog.json";

export function listPokemons(): Pokemon[] {
    return readFile(FILE_PATH);
}

export function addPokemon(
    pokemon: Pokemon
): boolean {

    const catalog = listPokemons();

    const exists = catalog.some(
        p => p.id === pokemon.id
    );

    if (exists) {
        return false;
    }

    catalog.push(pokemon);

    writeFile(FILE_PATH, catalog);

    return true;
}

export function removePokemon(
    id: number
): boolean {

    const catalog = listPokemons();

    const filtered = catalog.filter(
        p => p.id !== id
    );

    if (filtered.length === catalog.length) {
        return false;
    }

    writeFile(FILE_PATH, filtered);

    return true;
}