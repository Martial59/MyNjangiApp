import { View, Text,SafeAreaView,ScrollView,Image,StyleSheet,TouchableOpacity } from 'react-native';
import {useNavigation} from '@react-navigation/native';


export default function Credit() {
    const navigation = useNavigation();
  return (
    <SafeAreaView>
      <ScrollView>
           <View style={styles.main}>
              <Image source={require('C:/Users/J-STORE/Desktop/MyNjangiApp/noItem.png')}/>
              <TouchableOpacity style={styles.creditBtn} onPress={() => navigation.navigate('Add_credit') }>
                   <Text style={styles.btn}>New Credit</Text>
                   <Image style={{width:20,height:20}} source={require('C:/Users/J-STORE/Desktop/MyNjangiApp/white-plus.png')}/>
              </TouchableOpacity>
           </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles=StyleSheet.create({
      btn:{
           color:'white',
           fontWeight:'bold',
          },
      creditBtn:{
           flexDirection:'row',
           gap:10,
           backgroundColor:'#3b82f6',
           height:30,
           width:200,
           alignItems:'center',
           justifyContent:'center',
           borderRadius:20,
          },
      main:{
          marginTop:150,
          alignItems:'center',
          },
    })