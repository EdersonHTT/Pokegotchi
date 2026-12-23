import React, { Dispatch, SetStateAction, useEffect, useState } from 'react'
import { Alert, Image, Pressable, StyleSheet, Text, View } from 'react-native'
import { PokemonData } from '../apis/api'

import img from '../../assets/background.png';
import { Ionicons } from '@expo/vector-icons';
import { black } from 'react-native-paper/lib/typescript/styles/themes/v2/colors';

interface IPokemonProps {
  pokemon: PokemonData,
}

const Game = ({ pokemon }: IPokemonProps) => {

  const imageUrl = pokemon.images.artwork ?? pokemon.images.sprite ?? pokemon.images.gif;
  const xpPercent = pokemon.xpMax > 0 ? Math.min(100, Math.max(0, (pokemon.xp / pokemon.xpMax) * 100)) : 0;
  const pokemonName = pokemon.name.slice(0,1).toLocaleUpperCase() + pokemon.name.slice(1, pokemon.name.length);

  const [ xp, setXp ] = useState<number>(pokemon.xp);
  const [ xpMax, setXpMax ] = useState<number>(pokemon.xpMax);
  const [ lvl, setLvl ] = useState<number>(pokemon.lvl);
  const [ lvlMax, setLvlMax ] = useState<number>(pokemon.lvlMinEvo);

  const [ satiety, setSatienty ] = useState<number>(pokemon.satiety);
  const [ happiness, setHappiness ] = useState<number>(pokemon.satiety);
  const [ energy, setEnergy ] = useState<number>(pokemon.satiety);
  const [ hygiene, setHygiene] = useState<number>(pokemon.satiety);

  const lowSatiety = satiety <= 50;
  const lowHygiene = hygiene <= 50;

  useEffect(() => {
    const intervalSatiety = setInterval(() => {
      setSatienty(previous => Math.max(0, previous - 0.3));
    }, 1000);

    const intervalHygiene = setInterval(() => {
      setHygiene(previous => Math.max(0, previous - 0.2));
    }, 1000);

    return () => clearInterval(intervalSatiety);
  }, []);

  useEffect(() => {
    if (!lowSatiety && !lowHygiene) return;
    
    
    const intervalHappiness = setInterval(() => {
      setHappiness(previous => Math.max(0, previous - 0.5));
    }, 1000);

    const intervalEnergy = setInterval(() => {
      setEnergy(previous => Math.max(0, previous - 0.5));
    }, 1000);

    return () => clearInterval(intervalHappiness);
  }, [lowSatiety, lowHygiene]);
  
  return (
    <View style={styles.container}>
      <View style={styles.screenFrame}>
        <View style={styles.display}>
          <Image source={img} style={styles.background} />

          <Text style={styles.pokemonName}>{pokemonName}</Text>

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
        <Text style={styles.lvlText}>Lvl: {pokemon.lvl}</Text>
        <View style={styles.xp}>
          <View style={styles.xpBar}>
            <View
              style={[
                styles.xpFill,
                {
                  width: `${xpPercent}%`,
                },
              ]}
            />
            <Text style={styles.xpCount}>
              {pokemon.xp}/{pokemon.xpMax}
            </Text>
          </View>
        </View>
      </View>

      <View style={styles.status}>
          <View style={styles.statusBar}>
            <View style={{ 
                backgroundColor: "#D4A373",
                height: '100%', 
                width: (satiety > 0 ? Math.min(100, Math.max(0, (satiety / 100) * 100)) : 0)+ '%'
              }} />
            <Ionicons name='fast-food-outline' 
              color={"white"}
              size={30}
              style={{position: 'absolute', left: 5}}
            /> 
          </View>
          <View style={styles.statusBar}>
            <View style={{ 
                backgroundColor: "#D6B86A" ,
                height: '100%', 
                width: (happiness > 0 ? Math.min(100, Math.max(0, (happiness / 100) * 100)) : 0)+ '%'
              }} />
            <Ionicons name='happy-outline' 
              color={"white"}
              size={30}
              style={{position: 'absolute', left: 5}}
            /> 
          </View>
          <View style={styles.statusBar}>
            <View style={{ 
              backgroundColor: "#7FA8C9",
              height: '100%', 
              width: (energy > 0 ? Math.min(100, Math.max(0, (energy / 100) * 100)) : 0)+ '%'
            }}/>
            <Ionicons name='flash-outline' 
              color={"white"}
              size={30}
              style={{position: 'absolute', left: 5}}
            /> 
          </View>
          <View style={styles.statusBar}>
            <View style={{ 
              backgroundColor: "#83B5A0",
              height: '100%', 
              width: (hygiene > 0 ? Math.min(100, Math.max(0, (hygiene / 100) * 100)) : 0)+ '%'
            }}/>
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
    height: 100,
    justifyContent: 'center',
    paddingHorizontal: 40,
    margin: 0,
    backgroundColor: '#bbb7f6'
  },
  pokemonName: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#ffffff',
    position: 'absolute',
    top: 5,
    left: 5,
  },
  lvlText: {
    fontSize: 20,
    fontWeight: 'bold'
  },
  xp: {
    width: '100%',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative'
  },
  xpBar: {
    flex: 1,
    height: 30,
    overflow: 'hidden',
    borderWidth: 3,
    borderColor: '#282A30',
    borderRadius: 4,
    backgroundColor: '#d9e1df',
    alignContent: 'center',
    justifyContent: 'center'
  },
  xpFill: {
    height: '100%',
    borderRadius: 999,
    backgroundColor: '#5b9bd5',
  },
  xpCount: {
    minWidth: 72,
    fontSize: 14,
    display: 'flex',
    fontWeight: 'bold',
    color: '#282A30',
    alignContent: 'center',
    textAlign: 'center',
    position: 'absolute',
    right: 0
  },
  buttons: {
    width: '100%',
    height: 96,
    alignItems: 'center',
    justifyContent: 'space-evenly',
    flexDirection: 'row',
    paddingHorizontal: 12,
    gap: 6,
    marginVertical: 15
  },
  status: {
    width: '100%',
    flexGrow: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 25,
    gap: 18,
  },
  statusBar: {
    width: '100%',
    backgroundColor: '#f1f1f1',
    height: 40,
    borderRadius: 5,
    borderWidth: 3,
    borderColor: 'black',
    marginBottom: 10,
    overflow: 'hidden',
    alignItems: 'flex-start',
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