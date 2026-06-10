import { getPokemon } from "./services/pokeApiService";
import {
    addPokemon,
    listPokemons,
    removePokemon
} from "./services/catalogService";

const args = process.argv.slice(2);

const command = args[0];

async function main() {

    try {

        switch (command) {

            case "search":

                const pokemon =
                    await getPokemon(args[1]);

                console.log(pokemon);

                break;

            case "add":

                const pokemonToAdd =
                    await getPokemon(args[1]);

                const added =
                    addPokemon(pokemonToAdd);

                console.log(
                    added
                    ? "Pokémon adicionado com sucesso."
                    : "Pokémon já cadastrado."
                );

                break;

            case "list":

                console.table(
                    listPokemons()
                );

                break;

            case "remove":

                const removed =
                    removePokemon(
                        Number(args[1])
                    );

                console.log(
                    removed
                    ? "Pokémon removido."
                    : "Pokémon não encontrado."
                );

                break;

            default:

                console.log(`
Comandos disponíveis:

search <nome|id>
add <nome|id>
list
remove <id>
                `);
        }

    } catch (error) {

        console.log(
            "Erro ao processar operação."
        );
    }
}

main();