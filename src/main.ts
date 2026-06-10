import { PokeApiService } from "./services/PokeApiService.js";
import { BoxService } from "./services/BoxService.js";
import { TerminalController } from "./controllers/TerminalController.js";

async function main(): Promise<void> {
  const apiService = new PokeApiService();

  const boxService = new BoxService(
    "./pc_box.json"
  );

  const controller = new TerminalController(
    apiService,
    boxService
  );

  await controller.buscarEAdicionar("pikachu");

  await controller.buscarEAdicionar("charmander");

  await controller.buscarEAdicionar("pikachu");

  await controller.buscarEAdicionar(
    "pokemon-inexistente"
  );

  console.log("\nCATÁLOGO:");

  await controller.listarCatalogo();

  await controller.removerPokemon(25);

  console.log("\nCATÁLOGO APÓS REMOÇÃO:");

  await controlle.listarCatalogo();
}

main();

