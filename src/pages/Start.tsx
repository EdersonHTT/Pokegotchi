import { Image, Pressable, StyleSheet, Text, View } from 'react-native'
import React, { useEffect, useState } from 'react'
import { getPokemon, PokemonData } from '../apis/api';

interface PokemonCardProps {
  define: React.Dispatch<React.SetStateAction<PokemonData | null>>;
}

const typeColors: Record<string, string> = {
  grass: '#55A95B',
  fire: '#E66A3D',
  water: '#4C91D8',
};

const typeNames: Record<string, string> = {
  grass: 'Planta',
  fire: 'Fogo',
  water: 'Água',
};

const Start = ({ define }: PokemonCardProps) => {
  const [ initials, setInitials ] = useState<PokemonData[] | null>(null);

  useEffect(() => {
    async function handleInitials() {
      const results = await Promise.all([
        getPokemon('bulbasaur'),
        getPokemon('charmander'),
        getPokemon('squirtle'),
      ]);
      const loadedPokemon = results.filter(
        (pokemon): pokemon is PokemonData => pokemon !== null
      );

      setInitials(loadedPokemon.length === results.length ? loadedPokemon : []);
    }
    handleInitials();
  }, []);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Escolha seu pokemon</Text>
      {initials === null ? (
        <Text style={styles.message}>Carregando iniciais...</Text>
      ) : initials.length === 0 ? (
        <Text style={styles.message}>Não foi possível carregar os iniciais.</Text>
      ) : (
        <View style={styles.cards}>
          {initials.map((pokemon) => {
            const type = pokemon.types[0] ?? '';
            const color = typeColors[type] ?? '#777777';
            const imageUrl = pokemon.images.artwork ?? pokemon.images.sprite;

            return (
              <Pressable
                key={pokemon.id}
                style={({ pressed }) => [styles.card, pressed && styles.cardPressed]}
                onPress={() => define(pokemon)}
                accessibilityRole="button"
                accessibilityLabel={`Escolher ${pokemon.name}`}
              >
                <View style={[styles.imageFrame, { borderColor: color }]}>
                  {imageUrl ? (
                    <Image
                      source={{ uri: imageUrl }}
                      style={styles.pokemonImage}
                      resizeMode="contain"
                      accessibilityLabel={pokemon.name}
                    />
                  ) : null}
                  {type ? (
                    <Text style={[styles.typeBadge, { backgroundColor: color }]}>
                      {typeNames[type] ?? type}
                    </Text>
                  ) : null}
                </View>
                <Text style={styles.name}>
                  {pokemon.name.charAt(0).toUpperCase() + pokemon.name.slice(1)}
                </Text>
              </Pressable>
            );
          })}
        </View>
      )}
    </View>
  )
}

export default Start

const styles = StyleSheet.create({
  container: {
    flex: 1,
    width: '100%',
    maxWidth: 480,
    alignSelf: 'center',
    justifyContent: 'center',
    paddingHorizontal: 16,
  },
  title: {
    marginBottom: 24,
    color: '#252525',
    fontSize: 28,
    fontWeight: '700',
    textAlign: 'center',
  },
  cards: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 8,
  },
  card: {
    flex: 1,
    alignItems: 'center',
  },
  cardPressed: {
    opacity: 0.7,
  },
  imageFrame: {
    width: '100%',
    aspectRatio: 1,
    borderWidth: 3,
    borderRadius: 16,
    overflow: 'hidden',
    backgroundColor: '#F7F7F7',
  },
  pokemonImage: {
    width: '100%',
    height: '100%',
  },
  typeBadge: {
    position: 'absolute',
    top: 5,
    right: 4,
    paddingHorizontal: 6,
    paddingVertical: 3,
    borderRadius: 10,
    color: '#FFFFFF',
    fontSize: 10,
    fontWeight: '700',
    overflow: 'hidden',
  },
  name: {
    marginTop: 10,
    color: '#252525',
    fontSize: 14,
    fontWeight: '700',
    textAlign: 'center',
  },
  message: {
    color: '#555555',
    fontSize: 16,
    textAlign: 'center',
  },
});