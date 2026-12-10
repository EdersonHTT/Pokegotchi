import React from 'react'
import { Image, StyleSheet, View } from 'react-native'
import { PokemonData } from '../apis/api'

import img from '../../assets/background.png';
import { Button, Card } from 'react-native-paper';
import { Ionicons } from '@expo/vector-icons';

interface IPokemonProps {
  pokemon: PokemonData
}

const Game = ({ pokemon }: IPokemonProps) => {
  const imageUrl = pokemon.images.artwork ?? pokemon.images.sprite ?? pokemon.images.gif;

  return (
    <View style={styles.container}>
      <View style={styles.screenFrame}>
        <View style={styles.display}>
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
      <View style={styles.status}>

      </View>
      <View style={styles.buttons}>
        <Button
          mode="contained"
          style={styles.btn}
          onPress={() => {}}
        >
          <Ionicons name='home' 
            color={"white"}
            size={16}
          /> 
        </Button>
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
  buttons: {
    width: '100%',
    justifyContent: 'space-between'
     
  },
  status: {
    width: '100%',
    flexGrow: 1,
  },
  btn: {
    backgroundColor: "black",
    color: 'white',
    padding: 0,

  }
})