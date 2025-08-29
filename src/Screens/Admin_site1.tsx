import {Text,View,StyleSheet,SafeAreaView,Image,TouchableOpacity,ScrollView} from 'react-native';
import {useNavigation} from '@react-navigation/native';

export default function Admin_site(){

const navigation = useNavigation();

    return(
          <SafeAreaView style={styles.SafeAreaView}>
               <View style={styles.main}>
                 <Image style={styles.fstImg} source={require('C:/Users/J-STORE/Desktop/MyNjangiApp/association.png')}/>
                   <ScrollView horizontal={true}>
                     <View style={styles.Component} >
                          <Image style={styles.tontineLogo} source={require('C:/Users/J-STORE/Desktop/MyNjangiApp/Tontine.png')}/>
                          <View style={styles.Msgs}>
                             <Text style={styles.fstMsg}>Create a new Tontine</Text>
                             <Text style={styles.scdMsg}>Ready to add an encourage members to join a new tontine ? </Text>
                          </View>
                          <TouchableOpacity style={styles.btn} onPress = {() => navigation.navigate('Addtontine')}>
                             <Text style={styles.btnText}>Create Now</Text>
                          </TouchableOpacity>
                    </View>
                    <View style={styles.Component}>
                       <Image style={styles.tontineLogo} source={require('C:/Users/J-STORE/Desktop/MyNjangiApp/Tontine_Logo.png')}/>
                           <View style={styles.Msgs}>
                                <Text style={styles.fstMsg}>Create a new Saving Bank</Text>
                                <Text style={styles.scdMsg}>Ready to add an encourage members to join a new Saving Bank ? </Text>
                           </View>
                                      <TouchableOpacity style={styles.btn}>
                                           <Text style={styles.btnText}>Create Now</Text>
                                      </TouchableOpacity>
                    </View>
                    <View style={styles.Component}>
                       <Image style={styles.tontineLogo} source={require('C:/Users/J-STORE/Desktop/MyNjangiApp/banque_scolaire.png')}/>
                           <View style={styles.Msgs}>
                                <Text style={styles.fstMsg}>Create a new School Bank</Text>
                                <Text style={styles.scdMsg}>Ready to add an encourage members to join a new School Bank ? </Text>
                           </View>
                                      <TouchableOpacity style={styles.btn} >
                                           <Text style={styles.btnText}>Create Now</Text>
                                      </TouchableOpacity>
                    </View>
                   </ScrollView>

               </View>
          </SafeAreaView>
        );
}

const styles = StyleSheet.create({
        btnText:{
             color:'white',
             fontWeight:'bold'
            },
        fstMsg:{
             fontWeight:700
            },
        btn:{
             marginTop:10,
             backgroundColor:'#FFAC1C',
             width:150,
             height:40,
             alignItems:'center',
             paddingTop:10,
             borderRadius:20
            },
        scdMsg:{
             marginLeft:13,
             color:'grey'
            },
        Msgs:{
             alignItems:'center',
             marginTop:20
            },
        tontineLogo:{
             width:'100%',
             height:150,
             borderBottomLeftRadius: 20,
             borderBottomRightRadius: 20,
            },
        Component:{
            alignItems:'center',
            height:300,
            width:200,
            marginTop:50,
            marginBottom:50,
            marginLeft:20,
            marginRight:20,
            borderWidth:0.2,
            borderRadius:12,
            borderColor:'grey',
            shadowColor:'orange',
            shadowOffset:{ width:0, height:0},
            shadowOpacity:1,
            shadowRadius:4,
            elevation:0,
            },
        fstImg:{
             width:'100%',
             height:'30%',
             borderTopLeftRadius: 50,
             borderTopRightRadius: 50,
            },
        main:{
            width:'100%',
            height:'85%',
            marginTop : 100,
            borderBottomLeftRadius:50,
            borderBottomRightRadius:50,
            borderTopLeftRadius: 50,
            borderTopRightRadius: 50,
            borderColor : 'orange',
            borderWidth:2,
            backgroundColor:'white'
            },
        SafeAreaView:{
              backgroundColor:'#FFAC1C',
              height:'100%'
            }

    });