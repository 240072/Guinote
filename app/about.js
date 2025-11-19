import { View, Text} from 'react-native';
import {Link} from 'expo-router';

export default function About(){
    return (
      <View style={{ flex: 1, justifyContent: 'center',
alignItems: 'center' }}>
      <Text>Pantalla de About</Text>
      <Link href="/">Volver a página inicial</Link>
    </View>
  
  );
}
