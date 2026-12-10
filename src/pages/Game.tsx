import React from 'react'
import { Image, StyleSheet, View } from 'react-native'
import { PokemonData } from '../apis/api'

import img from '../../assets/background.png';
import { Button } from 'react-native-paper';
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
        <Button
          mode="contained"
          compact
          buttonColor="#C58A50"
          style={[styles.btn, styles.sideBtn, styles.outerBtn]}
          contentStyle={styles.sideBtnContent}
          onPress={() => {}}
        >
          <Ionicons name='fast-food-outline' color={"white"} size={28} />
        </Button>
        <Button
          mode="contained"
          compact
          buttonColor="#C58A50"
          style={[styles.btn, styles.sideBtn, styles.innerBtn]} 
          contentStyle={styles.sideBtnContent}
          onPress={() => {}}
        >
          <Ionicons name='happy-outline' color={"white"} size={28} />
        </Button>
        <Button
          mode="contained"
          compact
          buttonColor="#C58A50"
          style={[styles.btn, styles.centerBtn]}
          contentStyle={styles.centerBtnContent}
          onPress={() => {}}
        >
          <Ionicons name='barbell-outline' color={"white"} size={34} />
        </Button>
        <Button
          mode="contained"
          compact
          buttonColor="#C58A50"
          style={[styles.btn, styles.sideBtn, styles.outerBtn]}
          contentStyle={styles.sideBtnContent}
          onPress={() => {}}
        >
          <Ionicons name='flash-outline' color={"white"} size={28} />
        </Button>
        <Button
          mode="contained"
          compact
          buttonColor="#C58A50"
          style={[styles.btn, styles.sideBtn, styles.outerBtn]}
          contentStyle={styles.sideBtnContent}
          onPress={() => {}}
        >
          <Ionicons name='water-outline' color={"white"} size={28} />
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
    height: 96,
    alignItems: 'center',
    justifyContent: 'center',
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
    overflow: 'visible',
    alignItems: 'center',
    justifyContent: 'center',
  },

  sideBtn: {
    width: 58,
    height: 58,
  },

  sideBtnContent: {
    width: 58,
    height: 58,
    padding: 0,
    margin: 0,
  },

  centerBtn: {
    width: 72,
    height: 72,
  },

  centerBtnContent: {
    width: 72,
    height: 72,
    padding: 0,
    margin: 0,
  },

  iconContainer: {
    width: '100%',
    height: '100%',
    alignItems: 'center',
    justifyContent: 'center',
  },

  outerBtn: {
    transform: [{ translateY: -12 }],
  },

  innerBtn: {
    transform: [{ translateY: -4 }],
  },
  
})