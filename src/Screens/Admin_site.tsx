import { useNavigation } from '@react-navigation/native';
import { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, SafeAreaView,Alert, Image } from 'react-native';

export default function Admin_site() {
  const navigation = useNavigation();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [valeur, setValeur] = useState('');
  const [valeur1, setValeur1] = useState('');

  const handleAdminSiteLogin = () => {
       if(!email || !password){
           Alert.alert('Error', 'Please fill in correctly your feilds');
           return;
           }
        if((email !== 'martialngongang59@gmail.com') || (password !== '9562') ){
                    Alert.alert('Error', 'Incorret entrings');
                    return;
                    }
        else{
            navigation.navigate('Admin_site1');
            }

      };

  return (
    <SafeAreaView style={styles.safeAreaView} >
      <View style={styles.main}>
                 <Image style={styles.logo} source= {require('C:/Users/J-STORE/Desktop/MyNjangiApp/martial.png')}/>
                     <View>

                            <View style={styles.Msg}>
                                <Text style={styles.firstMsg}>Ready to Login as an Administrator ?</Text>
                                <Text style={styles.secondMsg}>Ready to create more Activities </Text>
                            </View>
                            <Text style={{fontWeight:'500', marginTop:20}}>Email</Text>
                            <TextInput
                               style={styles.textZone}
                               value = {email}
                               onChangeText = {(text) => setEmail(text)}
                               placeholder="Enter your Email"/>
                            <Text style={{fontWeight:'500' , marginTop:20}}>Password</Text>
                            <TextInput
                                style={styles.textZone}
                                value = {password}
                                onChangeText = {(text) => setPassword(text)}
                                placeholder="Enter your password"
                                secureTextEntry={true}/>
                            <TouchableOpacity onPress={handleAdminSiteLogin} style={styles.button}>
                                                  <Text style={styles.mainButton}>Login</Text>
                            </TouchableOpacity>



                 </View>
                     </View>
    </SafeAreaView>
  );
}
const styles = StyleSheet.create({
    orTextSignup:{
        fontWeight:'500'
        },
    alternText:{
         fontWeight:'500',
         marginRight:10,
         marginLeft:10
        },
    opt2:{
         color:'#7C808D',
         fontSize:15,
         fontWeight:'500'
        },
    opt1:{
        color:'#7C808D',
        fontSize:15,
        fontWeight:'500'
        },
    position:{
        flexDirection:'row',
        justifyContent:'space-between'
        },
    pic1:{
        height:25,
        width:20
        },
    signuplink:{
          color:'orange'
        },
     mainSignupContainer:{
                  flexDirection:'row',
                  justifyContent:'space-between',
                  marginRight:60,
                  marginLeft:60,
                  marginTop:20
                 },
             logo:{
                  width:250,
                  height:50,
                  marginLeft:50,
                  marginBottom:20
                 },
             Altern:{
                  backgroundColor: 'white',
                  borderRadius:50,
                  width:100,
                  height:50,
                  flexDirection: 'row',
                  justifyContent:'center',
                  alignItems:'center'
                 },
             alternative:{
                           flexDirection:'row',
                           justifyContent:'space-between',
                           marginTop:15

             },
             orText:{
             color:'#7C808D',
             justifyContent:'center',
             marginLeft:80,
             marginTop:20
             },
             mainButton:
              {
                  fontWeight:'bold',
                  color:'white',
                  fontSize:16
              },
             button:{
                           height:50,
                           width:'100%',
                           paddingTop:5,
                           alignItems:'center',
                           justifyContent:'center',
                           backgroundColor:'orange',
                           borderRadius:25,
                           marginTop:20
                         },
                      opts:{
                            flexDirection:'row',
                            justifyContent:'space-between',
                            marginTop:'20'
                          },
                      textZone:{
                            borderColor: 'grey',
                            borderWidth:2,
                            borderRadius:10,
                            marginTop:10
                          },
                      safeAreaView:{
                                     flex:1,
                                     justifyContent:'center',
                                     alignItems:'center',
                                     marginLeft:50,
                                     marginRight:50,
                                     marginBottom:100,
                                     marginTop:100,
                                    borderRadius:10,
                                    borderColor:'grey',



                                   },
                               firstMsg:{
                                    color:'black',
                                    fontWeight:'bold',
                                    fontSize:27
                                   },
                               secondMsg:{
                                   color:'grey',
                                   fontSize:15,
                                   marginTop:10
                                   },

    });
