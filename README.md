# Consume a Public API - PokéAPI

A simple HTML, CSS, and JavaScript app.

## Features

- Fetches Pokémon card data from the PokéAPI `/pokemon?limit=12` endpoint.
- Fetches Pokémon type data from the `/type/{selectedType}` endpoint.
- Uses a dropdown beside `Type Endpoint:` so the user can choose the type endpoint value.
- Displays fetched data as Pokémon cards and a readable type information list.
- Includes basic error handling with a visible error message.
- Includes a "Simulate API Failure" button to demonstrate the error state.

## How to Run

Open `index.html` directly in a web browser.

## API Used

PokéAPI: https://pokeapi.co/

Example endpoints used:

- `https://pokeapi.co/api/v2/pokemon?limit=12`
- `https://pokeapi.co/api/v2/type/fire`
- `https://pokeapi.co/api/v2/type/water`
- `https://pokeapi.co/api/v2/type/grass`
