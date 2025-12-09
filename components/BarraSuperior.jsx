import React from 'react';
import {Pressable, Text, StyleSheet, Image } from 'react-native';
import { useFonts } from 'expo-font';
import { View } from 'react-native-web';

export function BarraSuperior({isLoged}) {
  const [fontsLoaded] = useFonts({
    Antiqua: require('../assets/fonts/UncialAntiqua-Regular.ttf'),
  });

  if (!fontsLoaded) {
    return null; 
  }

  return (<View>
    <Pressable
      onPress={() => {
            setParams({ });
            router.push({ 
                pathname: "/" , 
                
            })
        }
}
    >
       <Image
    source={{ uri: 'https://raw.githubusercontent.com/240072/Components_Guinote/refs/heads/main/Images/emoteHouse.png' }}
    style={{ width: 50, height: 50 }}
  />
    </Pressable>
    <Pressable
      style={styles.image}
      onPress={() => {
            setParams({ });
            router.push({ 
                pathname: "/loginScreen.js" , 
                
            })
        }}
    >
       <Image
    source={{ uri: 'https://raw.githubusercontent.com/240072/Components_Guinote/refs/heads/main/Images/emoteCarro.png' }}
    style={{ width: 50, height: 50 }}
  />
    </Pressable>
    </View>
  );
}
const styles = StyleSheet.create({
image: {
    
  },
}
  /*,
  text: {
    color: '#000000ff',
    fontWeight: 'bold',
    fontFamily: 'Antiqua',
  },*/
);
