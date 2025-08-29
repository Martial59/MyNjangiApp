/**
 * Sample React Native App
 * https://github.com/facebook/react-native
 *
 * @format
 */
import LinearGradient from 'react-native-linear-gradient';
import {CheckBox} from 'react-native-paper';
import {useState} from 'react';
import { StatusBar, StyleSheet, useColorScheme, View, Text,SafeAreaView, TextInput,Image, TouchableOpacity,ImageBackground} from 'react-native';

function App() {
    const [valeur, setValeur] = useState('');
    const [valeur1, setValeur1] = useState('');
    const [checked, setChecked] = useState(false);
  return (
      <SafeAreaView style={styles.safeAreaView}>
          <View style={styles.main}>

                 <Text style={styles.firstMsg}>Stay Connected With Us</Text>
                 <Text style={styles.secondMsg}>Stay connected with us for updates, tips and everything your need to boost{'\n'}{'\n'}</Text>
                 <Text style={styles.emailLabel}>Email{'\n'}</Text>
                 <TextInput
                    style={styles.textZone}
                    value = {valeur}
                    onChangeText = {(text) => setValeur(text)}
                    placeholder="Enter your Email"
                 /><Text>{'\n'}</Text>
                 <Text style={styles.emailLabel}>Password{'\n'}</Text>
                 <TextInput
                     style={styles.textZone}
                     value = {valeur1}
                     onChangeText = {(text) => setValeur1(text)}
                     placeholder="Enter your password"
                     secureTextEntry={true}
                 /><Text>{'\n'}</Text>
                 <View style={styles.opts}>
                    <Text style={styles.opt1}>Keep me logged in.</Text>
                    <Text style={styles.opt2}>Forgot Password?</Text>
                 </View><Text>{'\n'}</Text>
                 <TouchableOpacity style={styles.button}>
                                       <Text>Submit</Text>
                 </TouchableOpacity>

          </View>
      </SafeAreaView>
  );
}

const styles = StyleSheet.create({
   button:{
         height:30,
         width:200,
         paddingTop:5,
         alignItems:'center',
         backgroundColor:'orange',
         borderRadius:10,
         marginLeft:50
       },
    opts:{
          flexDirection:'row',
          justifyContent:'space-between'
        },
    textZone:{
          borderColor: 'grey',
          borderWidth:2,
          borderRadius:10
        },
    safeAreaView:{
          flex:1,
          justifyContent:'center',
          alignItems:'center',
          marginLeft:60,
          marginRight:50
        },
    firstMsg:{
         color:'black',
         fontWeight:'bold',
         fontSize:27
        },
    secondMsg:{
        color:'grey',
        fontSize:15
        }


});
<CheckBox
                       status={checked ? 'checked' : 'unchecked'}
                       onPress={() => setChecked(!checked)}
                     />

                     <LinearGradient
                                         colors={['#4c669f', '#3b5998', '#192f6a']}
                                         style={styles.container}
                                         start={{x: 0, y: 0}}
                                         end={{x: 1, y: 1}}
                                       />
export default App;

<TouchableOpacity onPress={() => navigation.navigate('Signup')}>
        <Text style={styles.signuplink}>Sign Up</Text>
      </TouchableOpacity>
      *

      //
    <SafeAreaView style={styles.safeAreaView}>
      <ScrollView contentContainerStyle={styles.scrollView}>
        <View style={styles.main}>
          <Text style={styles.title}>Activities</Text>
          <Text style={styles.subtitle}>Your recent activities and events</Text>

          {/* Upcoming Events Section */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Upcoming Events</Text>

            <TouchableOpacity style={styles.activityCard}>
              <View style={styles.activityIcon}>
                <Text style={styles.iconText}>📅</Text>
              </View>
              <View style={styles.activityDetails}>
                <Text style={styles.activityName}>Community Meeting</Text>
                <Text style={styles.activityDate}>June 15, 2023 - 2:00 PM</Text>
                <Text style={styles.activityLocation}>Community Center</Text>
              </View>
            </TouchableOpacity>

            <TouchableOpacity style={styles.activityCard}>
              <View style={styles.activityIcon}>
                <Text style={styles.iconText}>💰</Text>
              </View>
              <View style={styles.activityDetails}>
                <Text style={styles.activityName}>Savings Collection</Text>
                <Text style={styles.activityDate}>June 20, 2023 - 10:00 AM</Text>
                <Text style={styles.activityLocation}>Main Hall</Text>
              </View>
            </TouchableOpacity>
          </View>

          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Recent Activities</Text>

            <View style={styles.activityItem}>
              <View style={[styles.statusIndicator, styles.successIndicator]} />
              <View style={styles.activityInfo}>
                <Text style={styles.activityText}>Payment Received from John</Text>
                <Text style={styles.activityTime}>2 hours ago</Text>
              </View>
              <Text style={styles.positiveAmount}>+$50.00</Text>
            </View>

            <View style={styles.activityItem}>
              <View style={[styles.statusIndicator, styles.infoIndicator]} />
              <View style={styles.activityInfo}>
                <Text style={styles.activityText}>Contribution Made</Text>
                <Text style={styles.activityTime}>Yesterday</Text>
              </View>
              <Text style={styles.negativeAmount}>-$25.00</Text>
            </View>

            <View style={styles.activityItem}>
              <View style={[styles.statusIndicator, styles.successIndicator]} />
              <View style={styles.activityInfo}>
                <Text style={styles.activityText}>Group Meeting Attended</Text>
                <Text style={styles.activityTime}>2 days ago</Text>
              </View>
            </View>
          </View>

          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Quick Actions</Text>
            <View style={styles.actionButtons}>
              <TouchableOpacity style={styles.actionButton}>
                <Text style={styles.actionButtonText}>Schedule Event</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.actionButton}>
                <Text style={styles.actionButtonText}>View Calendar</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>



