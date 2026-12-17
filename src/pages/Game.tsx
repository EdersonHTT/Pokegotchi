import React from 'react'
import { Image, Pressable, StyleSheet, Text, View } from 'react-native'
import { PokemonData } from '../apis/api'

import img from '../../assets/background.png';
import { Ionicons } from '@expo/vector-icons';

interface IPokemonProps {
  pokemon: PokemonData
}

const statusBarStyle = {
  width: '100%',
  height: '100%',
}

const Game = ({ pokemon }: IPokemonProps) => {
  const imageUrl = pokemon.images.artwork ?? pokemon.images.sprite ?? pokemon.images.gif;

  return (
    <View style={styles.container}>
      <View style={styles.screenFrame}>
        <View style={styles.display}>
        <Text style={styles.pokemonName}>{pokemon.name}</Text>
          <Image source={img} style={styles.background} />
          {imageUrl ? (
            <Image
              source={{ uri: imageUrl }}
              style={styles.pokemonImage}
              resizeMode="contain"
              accessibilityLabel={pokemon.name}
            />
          ) : null}
        </View>
      </View>
      <View style={styles.infoPokemon}>
        <Text style={styles.pokemonType}>{pokemon.types?.join(', ')}</Text>
      </View>
      <View style={styles.status}>
          <View style={styles.statusBar}><View style={{...statusBarStyle, backgroundColor: "#D4A373" }}>
            </View>
            <Ionicons name='fast-food-outline' 
              color={"white"}
              size={30}
              style={{position: 'absolute', left: 5}}
            /> 
          </View>
          <View style={styles.statusBar}><View style={{...statusBarStyle, backgroundColor: "#D6B86A" }}>
            </View>
            <Ionicons name='happy-outline' 
              color={"white"}
              size={30}
              style={{position: 'absolute', left: 5}}
            /> 
          </View>
          <View style={styles.statusBar}><View style={{...statusBarStyle, backgroundColor: "#7FA8C9" }}>
            </View>
            <Ionicons name='flash-outline' 
              color={"white"}
              size={30}
              style={{position: 'absolute', left: 5}}
            /> 
          </View>
          <View style={styles.statusBar}><View style={{...statusBarStyle, backgroundColor: "#83B5A0" }}>
            </View>
            <Ionicons name='water-outline' 
              color={"white"}
              size={30}
              style={{position: 'absolute', left: 5}}
            /> 
          </View>
      </View>
      <View style={styles.buttons}>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Alimentar Pokémon"
          style={[styles.btn, styles.sideBtn, styles.outerBtn, { backgroundColor: '#C58A50' }]}
          onPress={() => {}}
        >
          <Ionicons name="fast-food-outline" color="white" size={28} />
        </Pressable>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Aumentar felicidade"
          style={[styles.btn, styles.sideBtn, styles.innerBtn, { backgroundColor: '#dbbc22' }]}
          onPress={() => {}}
        >
          <Ionicons name="happy-outline" color="white" size={28} />
        </Pressable>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Treinar Pokémon"
          style={[styles.btn, styles.centerBtn, { backgroundColor: '#c55850' }]}
          onPress={() => {}}
        >
          <Ionicons name="barbell-outline" color="white" size={38} />
        </Pressable>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Aumentar energia"
          style={[styles.btn, styles.sideBtn, styles.innerBtn, { backgroundColor: '#559bd4' }]}
          onPress={() => {}}
        >
          <Ionicons name="flash-outline" color="white" size={28} />
        </Pressable>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Dar água ao Pokémon"
          style={[styles.btn, styles.sideBtn, styles.outerBtn, { backgroundColor: '#5ab790' }]}
          onPress={() => {}}
        >
          <Ionicons name="water-outline" color="white" size={28} />
        </Pressable>
      </View>
    </View>
  )
}

export default Game

const styles = StyleSheet.create({
  container: {
    flex: 1,
    width: '100%',
    alignItems: 'center',
    paddingTop: 24,
  },
  screenFrame: {
    width: '92%',
    maxWidth: 420,
    aspectRatio: 1.25,
    padding: 14,
    borderRadius: 18,
    backgroundColor: '#282A30',
  },
  display: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
    borderWidth: 4,
    borderColor: '#8e9681',
    borderRadius: 5,
    backgroundColor: '#589f3c',
  },
  background: {
    position: 'absolute',
    width: '100%',
    height: '100%',
  },
  pokemonImage: {
    width: '60%',
    height: '60%',
  },
  infoPokemon: {
    width: '100%',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 10,
    gap: 4,
  },
  pokemonName: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#282A30',
  },
  pokemonType: {
    fontSize: 16,
    color: '#282A30',
  },
  buttons: {
    width: '100%',
    height: 96,
    alignItems: 'center',
    justifyContent: 'space-evenly',
    flexDirection: 'row',
    paddingHorizontal: 12,
    gap: 6,
  },
  status: {
    width: '100%',
    flexGrow: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 10,
    gap: 20,
  },
  statusBar: {
    width: '100%',
    height: 40,
    borderRadius: 5,
    borderWidth: 3,
    borderColor: 'black',
    marginBottom: 10,
    overflow: 'hidden',
    alignItems: 'center',
    justifyContent: 'center',
  },

  btn: {
    borderRadius: 999,
    borderWidth: 3,
    borderColor: '#282A30',
    padding: 0,
    margin: 0,
    elevation: 5,
    alignItems: 'center',
    justifyContent: 'center',
  },

  sideBtn: {
    width: 58,
    height: 58,
  },

  centerBtn: {
    width: 72,
    height: 72,
  },

  outerBtn: {
    transform: [{ translateY: -12 }],
  },

  innerBtn: {
    transform: [{ translateY: -4 }],
  },
  
})