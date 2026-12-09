
const URL = "https://pokeapi.co/api/v2/pokemon/"

export interface PokemonData {
  id: number;
  name: string;
  lvl: number
  lvlMinEvo: number,
  xp: number,
  xpMax: number,

  satiety: number,
  happiness: number,
  energy: number,
  hygiene: number,

  images: {
    artwork: string | null;
    sprite: string | null;
    gif: string | null;
  };
  evolutionName: string;
  types: string[]
}

export async function getPokemon(name: string): Promise<PokemonData | null> {
  try {
    const response = await fetch(
      `${URL}${name.toLowerCase()}`
    );

    if (!response.ok) {
      throw new Error("Pokémon não encontrado.");
    }

    const pokemon = await response.json();

    const speciesResponse = await fetch(pokemon.species.url);
    const species = await speciesResponse.json();

    const evolutionResponse = await fetch(
      species.evolution_chain.url
    );
    const evolution = await evolutionResponse.json();

    const description = species.flavor_text_entries.find(
        (entry: any) => entry.language.name === "pt"
    )?.flavor_text;

    const types = pokemon.types.map(
      (item: any) => item.type.name
    );


    return {
      id: pokemon.id,
      name: pokemon.name,
      lvl: 1,
      lvlMinEvo: Number(evolution.chain.evolves_to[0].evolution_details[0].min_level),
      xp: 0,
      xpMax: 100,

      satiety: 100,
      happiness: 100,
      energy: 100,
      hygiene: 100,

      images: {
        artwork:
          pokemon.sprites.other["official-artwork"].front_default,

        sprite: pokemon.sprites.front_default,

        gif:
          pokemon.sprites.other.showdown.front_default
      },

      evolutionName: evolution.chain.evolves_to[0].species.name,
      types,
    };

  } catch (error) {
    console.error("Error fetching Pokemon:", error);
    return null;
  }
}
