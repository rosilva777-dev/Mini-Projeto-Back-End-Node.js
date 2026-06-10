# Pokédex TypeScript Lite

Projeto desenvolvido em Node.js e TypeScript para consulta e gerenciamento simples de Pokémon utilizando a PokeAPI.

## Funcionalidades

- Buscar Pokémon por nome ou ID
- Salvar Pokémon localmente
- Evitar duplicações
- Listar Pokémon cadastrados
- Remover Pokémon do catálogo

## Instalação

```bash
npm install
```

## Executar

### Buscar Pokémon

```bash
npm start search pikachu
```

ou

```bash
npm start search 25
```

### Adicionar Pokémon

```bash
npm start add pikachu
```

### Listar catálogo

```bash
npm start list
```

### Remover Pokémon

```bash
npm start remove 25
```

## Exemplo de objeto salvo

```json
{
  "id": 25,
  "name": "pikachu",
  "height": 4,
  "weight": 60,
  "types": ["electric"]
}
```