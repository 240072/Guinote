import { View, Image, ImageBackground, StyleSheet,Text} from 'react-native';
import {RellenarFomulario} from '../components/RellenarFormulario';
import * as Linking from 'expo-linking';
import { BarraSuperior } from '../components/BarraSuperior';
import {RellenarFormulario} from '../components/RellenarFormulario';
import { LabelFormulario } from '../components/LabelFormulario';


export default function formulario(){


    return (
       
    
<ImageBackground 
  source={{ uri: 'https://raw.githubusercontent.com/240072/Components_Guinote/refs/heads/main/Images/fondoTabla.jpg' }}
  style={styles.background}
      resizeMode="cover"> 
    
        
    <View style={{ flex: 1, alignItems: 'left', alignItems: 'left' }}>
                
        <View style={{ flex: 1, alignItems: 'flex-start' }}>
            <Image
                    source={{ uri: 'https://raw.githubusercontent.com/240072/Components_Guinote/refs/heads/main/Images/logoGuinote.png' }}
                    style={{ width: 150, height: 150 }}
            />      
        </View>  
        <View style={{ flex: 1, alignItems: 'flex-start' }}>
            <LabelFormulario label="Nombre Pareja"/>   
            <RellenarFormulario value = "pareja" onChangeText placeholderlabel="Escribe Nombre Pareja"/>
            <LabelFormulario label="Nombre Jugador 1"/>   
            <RellenarFormulario value = "jugador1" onChangeText placeholderlabel="Escribe Nombre Jugador 1"/>
            <LabelFormulario label="Apellidos Jugador 1"/>   
            <RellenarFormulario value = "apellidos1" onChangeText placeholderlabel="Escribe Apellidos Jugador 1"/>
            <LabelFormulario label="Nombre Jugador 2"/>   
            <RellenarFormulario value = "jugador2" onChangeText placeholderlabel="Escribe Nombre Jugador 2"/>
            <LabelFormulario label="Apellidos Jugador 2"/>   
            <RellenarFormulario value = "apellidos2" onChangeText placeholderlabel="Escribe Apellidos Jugador 2"/>
            <LabelFormulario label="Nivel de experiencia en guiñote"/> 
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
      
