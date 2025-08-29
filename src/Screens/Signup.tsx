/**
 * Sample React Native App
 * https://github.com/facebook/react-native
 *
 * @format
 */
import { useNavigation } from '@react-navigation/native';
import {CheckBox} from 'react-native-paper';
import {useState} from 'react';
import { StatusBar, StyleSheet, useColorScheme, View, Text,SafeAreaView, TextInput,Image, Alert, TouchableOpacity,ImageBackground} from 'react-native';

export default function Signup() {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [cPassword, setCPassword] = useState('');
    const [phNumber, setPhNumber] = useState('');
    const [checked, setChecked] = useState(false);
    const navigation = useNavigation();
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    const handleSignup = () => {

        if(!name || !email || !password || !cPassword || !phNumber){
            Alert.alert('Error', 'Please fill in all your feilds');
            return;
            }
        if(password !== cPassword){
            Alert.alert('Error', 'Password does not mactch');
            return;
            }

        if (!emailRegex.test(email)) {
            Alert.alert('Error', 'Please enter a valid email address');
            return;
            }
        else{
            navigation.navigate('LOGIN');
            }
};

  return (
      <SafeAreaView style={styles.safeAreaView}>
      <View style={styles.main}>
      <Image style={styles.logo} source= {require('C:/Users/J-STORE/Desktop/MyNjangiApp/martial.png')}/>
          <Text></Text>
          <View>
                 <Text style={styles.firstMsg}>Create Account</Text>
                 <Text style={styles.secondMsg}>Create your account and start a new journey with us</Text>
                 <Text style={styles.nameLabel}>Name</Text>
                 <TextInput
                    style={styles.textZone}
                    value = {name}
                    onChangeText = {(text) => setName(text)}
                    placeholder="Enter your Name"
                 />
                 <Text style={styles.emailLabel}>Email</Text>
                 <TextInput
                    style={styles.textZone}
                    value = {email}
                    onChangeText = {(text) => setEmail(text)}
                    placeholder="Enter your Email"
                 />
                 <Text style={styles.emailLabel}>Password</Text>
                 <TextInput
                     style={styles.textZone}
                     value = {password}
                     onChangeText = {(text) => setPassword(text)}
                     placeholder="Enter your password"
                     secureTextEntry={true}
                 />
                 <Text style={styles.emailLabel}>Confirm Password</Text>
                 <TextInput
                     style={styles.textZone}
                     value = {cPassword}
                     onChangeText = {(text) => setCPassword(text)}
                     placeholder="Enter your password"
                     secureTextEntry={true}
                 />
                 <Text style={styles.emailLabel}>Phone Number</Text>
                                  <TextInput
                                      style={styles.textZone}
                                      value = {phNumber}
                                      onChangeText = {(text) => setPhNumber(text)}
                                      placeholder="+237656462875"
                                      secureTextEntry={true}
                                  />
                 <View style={styles.termsAndpolicy}>
                                     <Text style={styles.note}>Agree to the</Text>
                                     <Text style={{color:'orange' ,fontWeight:'bold', fontSize:15}}>Terms of use </Text>
                                     <Text style={styles.note}>and</Text>
                                     <Text style={{color:'orange', fontWeight:'bold',fontSize:15}}>Privacy Policy</Text>
                 </View>
                 <TouchableOpacity onPress={handleSignup} style={styles.button}>
                                       <Text style={styles.mainButton}>Create Account</Text>
                 </TouchableOpacity>





      </View>
          </View>
      </SafeAreaView>
  );
}

const styles = StyleSheet.create({
    note:{
        color:'#7C808D',
        fontSize:15
        },
    termsAndpolicy:{
        flexDirection: 'row',
        justifyContent:'space-between',
        marginTop:70
        },
    emailLabel:{
         fontWeight:'500',
         marginTop:15
        },
    nameLabel:{
         fontWeight:'500',
         marginTop:15
        },
    logo:{
         width:250,
         height:50,
         marginLeft:50,
         marginBottom:30
        },
    mainButton:{
        fontWeight:'bold',
        color:'white',
        fontSize:16
        },
   button:{
         height:50,
         width:'100%',
         alignItems:'center',
         justifyContent:'center',
         backgroundColor:'orange',
         borderRadius:25,
         marginTop:10
       },
    textZone:{
          borderColor: 'grey',
          borderWidth:2,
          borderRadius:10,
          height:40,
          marginTop:10
        },
    safeAreaView:{
          flex:1,
          justifyContent:'center',
          alignItems:'center',
          marginLeft:50,
          marginRight:50

        },
    firstMsg:{
         color:'black',
         fontWeight:'bold',
         fontSize:27,
        },
    secondMsg:{
        color:'grey',
        fontSize:18,
        marginTop:10
        },


});

export default Signup;

