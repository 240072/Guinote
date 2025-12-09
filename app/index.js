import { View, Image, ImageBackground, StyleSheet} from 'react-native';
import {GButton} from '../components/GButton'
import * as Linking from 'expo-linking';
import {useRouter} from 'expo-router';

import { BarraSuperior } from '../components/BarraSuperior';


export default function Index(){

const router = useRouter();

  const historia = () => { Linking.openURL(url);
}
  const juega = () => { Linking.openURL('https://guiñotepro.es/');
}
  const doSomething = () => { 
    alert('hola')
    router.push({ 
      pathname:"/formulario"
    })
}
 

    return (
    
<ImageBackground 
  source={{ uri: 'https://raw.githubusercontent.com/240072/Components_Guinote/refs/heads/main/Images/fondo.jpg' }}
  style={styles.background}
      resizeMode="cover"
    >
  <View style={{ flex: 1, alignItems: 'left', alignItems: 'left' }}>
    <View style={{ flex: 1, alignItems: 'center', flexDirection: 'row', justifyContent: 'space-around' }}>    
      <BarraSuperior/>
    </View>
    <View style={{ flex: 1, alignItems: 'flex-start' }}>
      <Image
        source={{ uri: 'https://raw.githubusercontent.com/240072/Components_Guinote/refs/heads/main/Images/logoGuinote.png' }}
        style={{ width: 150, height: 150 }}
      />      
    </View>  

    <View style={{ flex: 1, alignItems: 'center', flexDirection: 'row', justifyContent: 'space-around' }}>    
      <GButton label="Historia" onPress= {() => historia()}/>
      <GButton label={'Aprende \n a Jugar'} onPress= {() => doSomething()}/>
      <GButton label= "Juega" onPress={() => juega()}/>
      </View> 
  </View>
</ImageBackground>

  );


}

const styles = StyleSheet.create({
  background: {
    flex: 1,
    width: '100%',
    height: '100%',
  },
  button: {
    backgroundColor: '#B1D943',
    padding: 12,
    borderRadius: 50,
    alignItems: 'center',
  },
  text: {
    color: '#000000ff',
    fontWeight: 'bold',
    fontFamily: 'Antiqua',
  },
});
      
