import { View, Text,SafeAreaView,ScrollView,Image,StyleSheet,TouchableOpacity } from 'react-native';
import {useNavigation} from '@react-navigation/native';


export default function Credit() {
    const navigation = useNavigation();
  return (
    <SafeAreaView>
      <ScrollView>
           <View style={styles.main}>
              <Image source={require('C:/Users/J-STORE/Desktop/MyNjangiApp/noItem.png')}/>
           </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles=StyleSheet.create({
      main:{
          marginTop:150,
          alignItems:'center',
          },
    })