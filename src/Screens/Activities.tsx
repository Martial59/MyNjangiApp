import React from 'react';
import {useNavigation} from '@react-navigation/native';
import { View, Text, StyleSheet, SafeAreaView, ScrollView, TouchableOpacity,Alert,TouchableHighlight,Image } from 'react-native';

export default function Activities() {

    const navigation = useNavigation();
    const act1Name = "One Family";

    const sayBonjour = () => {
          Alert.alert('Please', 'Say bonjour');
          return;
         }

  return (
      <SafeAreaView style={styles.SafeAreaView}>
           <ScrollView>
             <View>
                <ScrollView horizontal={true}>
                 <View style={styles.head}>
                    <Image style={styles.img} source={require('C:/Users/J-STORE/Desktop/MyNjangiApp/immobiler.png')}/>
                    <Image style={styles.img} source={require('C:/Users/J-STORE/Desktop/MyNjangiApp/association.png')}/>
                    <Image style={styles.img} source={require('C:/Users/J-STORE/Desktop/MyNjangiApp/santé.png')}/>
                    <Image style={styles.img} source={require('C:/Users/J-STORE/Desktop/MyNjangiApp/commerce.png')}/>
                    <Image style={styles.img} source={require('C:/Users/J-STORE/Desktop/MyNjangiApp/banque_scolaire.png')}/>
                    <Image style={styles.img} source={require('C:/Users/J-STORE/Desktop/MyNjangiApp/scolaire.png')}/>
                    <Image style={styles.img} source={require('C:/Users/J-STORE/Desktop/MyNjangiApp/Tontine.png')}/>
                 </View>
                </ScrollView>
                <View style={styles.body}>
                  <ScrollView>
                     <Text style={styles.text}>Joined Communities</Text>
                     <View >
                        <View style={styles.card}>
                           <View style={styles.subCard}>
                                <Image style={styles.cardImg} source={require('C:/Users/J-STORE/Desktop/MyNjangiApp/one_family.png')}/>
                                <View style={styles.detailSubCard}>
                                     <Text style={styles.subText}>One Family</Text>
                                     <Text style={styles.subsubText}>LeaderShip and Unity</Text>
                                </View>
                           </View>
                           <TouchableOpacity onPress={() => navigation.navigate('Act1', { sharedText : act1Name })}>
                               <Image style={styles.arrowLogo} source={require('C:/Users/J-STORE/Desktop/MyNjangiApp/arrow.png')}/>
                           </TouchableOpacity>
                        </View>
                     </View>
                     <View >
                        <View style={styles.card}>
                           <View style={styles.subCard}>
                                <Image style={styles.cardImg} source={require('C:/Users/J-STORE/Desktop/MyNjangiApp/saving.png')}/>
                                <View style={styles.detailSubCard}>
                                     <Text style={styles.subText}>Monthly Saving</Text>
                                     <Text style={styles.subsubText}>LeaderShip and Unity</Text>
                                </View>
                           </View>
                           <TouchableOpacity onPress={sayBonjour}>
                           <Image style={styles.arrowLogo} source={require('C:/Users/J-STORE/Desktop/MyNjangiApp/arrow.png')}/>
                           </TouchableOpacity>
                        </View>
                     </View>
                     <View >
                        <View style={styles.card}>
                           <View style={styles.subCard}>
                                <Image style={styles.cardImg} source={require('C:/Users/J-STORE/Desktop/MyNjangiApp/entrepreneur.png')}/>
                                <View style={styles.detailSubCard}>
                                     <Text style={styles.subText}>Future Entrepreneur</Text>
                                     <Text style={styles.subsubText}>LeaderShip and Unity</Text>
                                </View>
                           </View>
                           <TouchableOpacity onPress={sayBonjour}>
                             <Image style={styles.arrowLogo} source={require('C:/Users/J-STORE/Desktop/MyNjangiApp/arrow.png')}/>
                           </TouchableOpacity>
                        </View>
                     </View>
                     <View >
                        <View style={styles.card}>
                           <View style={styles.subCard}>
                                <Image style={styles.cardImg} source={require('C:/Users/J-STORE/Desktop/MyNjangiApp/school_saving.png')}/>
                                <View style={styles.detailSubCard}>
                                     <Text style={styles.subText}>Back-To-School Saving</Text>
                                     <Text style={styles.subsubText}>LeaderShip and Unity</Text>
                                </View>
                           </View>
                           <TouchableOpacity onPress={sayBonjour}>
                              <Image style={styles.arrowLogo} source={require('C:/Users/J-STORE/Desktop/MyNjangiApp/arrow.png')}/>
                           </TouchableOpacity>
                        </View>
                     </View>
                     <View >
                        <View style={styles.card}>
                           <View style={styles.subCard}>
                                <Image style={styles.cardImg} source={require('C:/Users/J-STORE/Desktop/MyNjangiApp/collegue.png')}/>
                                <View style={styles.detailSubCard}>
                                     <Text style={styles.subText}>Freindship Zone</Text>
                                     <Text style={styles.subsubText}>LeaderShip and Unity</Text>
                                </View>
                           </View>
                           <TouchableOpacity onPress={sayBonjour}>
                               <Image style={styles.arrowLogo} source={require('C:/Users/J-STORE/Desktop/MyNjangiApp/arrow.png')}/>
                           </TouchableOpacity>
                        </View>
                     </View>
                     <View >
                        <View style={styles.card}>
                           <View style={styles.subCard}>
                                <Image style={styles.cardImg} source={require('C:/Users/J-STORE/Desktop/MyNjangiApp/saving1.png')}/>
                                <View style={styles.detailSubCard}>
                                     <Text style={styles.subText}>Monthly Saving</Text>
                                     <Text style={styles.subsubText}>LeaderShip and Unity</Text>
                                </View>
                           </View>
                          <TouchableOpacity onPress={sayBonjour}>
                           <Image style={styles.arrowLogo} source={require('C:/Users/J-STORE/Desktop/MyNjangiApp/arrow.png')}/>
                          </TouchableOpacity>
                        </View>
                     </View>
                  </ScrollView>
                </View>
             </View>
            </ScrollView>
      </SafeAreaView>
      );
}

const styles = StyleSheet.create({
    subsubText:{
        fontSize:12,
        color:'grey'
        },
    subText:{
         fontWeight:'bold',
         fontSize:15
        },
    arrowLogo:{

         width:20,
         height:20,
         marginTop:37,
         marginRight:11,
         borderRadius:50
        },
    body:{
         marginLeft:10,
         marginRight:20,
        },
    card:{
        marginTop:20,
        marginLeft:10,
        flexDirection:'row',
        justifyContent:'space-between',
        height:90,
        borderRadius:20,
        backgroundColor:'white',
        elevation:4,
        shadowColor:'grey',
        shadowOpacity:20,
        shadowRadius:5,
        },
    detailSubCard:{
         marginTop:15,
        },
    subCard:{
         flexDirection:'row',
         gap:10
        },
    cardImg:{
         width:100,
         height:70,
         borderRadius:20,
         marginTop:11,
         marginLeft:11,
         marginBottom:11
        },
    text:{
         fontWeight:'bold',
         fontSize:20,
         marginTop:20,
        },
    img:{
          width:140,
          height:140,
          borderRadius:20,
        },
    head:{
          marginTop:20,
          marginLeft:10,
          marginRight:10,
          flex:1,
          flexDirection:'row',
          justifyContent:'space-between',
          gap:20

        },
    SafeAreaView:{
          backgroundColor:'#f0f4f8',
          height:'100%'
        },
});