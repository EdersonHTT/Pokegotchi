import { StatusBar } from 'expo-status-bar';
import { useEffect, useState } from 'react';
import { Image, StyleSheet, Text, View } from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import { getPokemon, PokemonData } from './src/apis/api';
import Start from './src/pages/Start';
import Game from './src/pages/Game';
import { PaperProvider } from 'react-native-paper';

export default function App() {
  const [ pokemon, setPokemon ] = useState<PokemonData | null>(null)

  // useEffect(() => {
  //   if()
  // }, [pokemon])
  
  return (
    <PaperProvider>
      <SafeAreaProvider>
        <SafeAreaView style={styles.container}>
          {
            pokemon != null?
            <Game pokemon={pokemon}/> :
            <Start define={setPokemon} />
          }
        </SafeAreaView>
      </SafeAreaProvider>
    </PaperProvider>
    
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
  img: {
    width: 100,
    height: 100,
  }
});
