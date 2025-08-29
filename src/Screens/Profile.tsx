import { View, Text,Image,StyleSheet,TouchableOpacity,SafeAreaView,ScrollView,TouchableHighlight } from 'react-native';
import { useNavigation } from '@react-navigation/native';

export default function Profile() {
    const navigation = useNavigation();
  return (
    <SafeAreaView>
      <ScrollView>
             <View style={styles.main}>
                     <View style={styles.image}>
                       <Image style={styles.profileLogo} source={require('C:/Users/J-STORE/Desktop/MyNjangiApp/user.png')}/>
                        <View style={styles.persoInfo}>
                           <Image style={styles.editLogo} source={require('C:/Users/J-STORE/Desktop/MyNjangiApp/edit.png')}/>
                        </View>
                     </View>
                     <View style={styles.info}>
                         <Text style={styles.name}>Kouasseu Martial</Text>
                         <Text style={styles.email}>martialngonang59@gmail.com{'\n'}{'\n'}</Text>
                         <TouchableOpacity style={styles.editBtn}>
                             <Text style={styles.BtnMsg}>Edit Profile</Text>
                         </TouchableOpacity>
                     </View>
                     <Text>{'\n'}</Text>
                     <View style={styles.difobjects}>
                         <Text style={styles.fstElement}>Account Settings{'\n'}</Text>
                     </View>
                     <View style={styles.detail1}>
                         <View style={styles.userInfo}>
                              <Image style={styles.pic1} source={require('C:/Users/J-STORE/Desktop/MyNjangiApp/userInfo.png')}/>
                             <View style={styles.content}>
                                <Text style={styles.note1}>Personal Informations</Text>
                                <Image style={styles.pic1} source={require('C:/Users/J-STORE/Desktop/MyNjangiApp/arrow.png')}/>
                             </View>
                         </View>
                         <View style={styles.userInfo}>
                              <Image style={styles.pic1} source={require('C:/Users/J-STORE/Desktop/MyNjangiApp/security.png')}/>
                              <View style={styles.content}>
                                 <Text style={styles.note1}>Password and Security</Text>
                                 <Image style={styles.pic1} source={require('C:/Users/J-STORE/Desktop/MyNjangiApp/arrow.png')}/>
                              </View>
                         </View>
                         <View style={styles.userInfo}>
                              <Image style={styles.pic1} source={require('C:/Users/J-STORE/Desktop/MyNjangiApp/userInfo.png')}/>
                              <View style={styles.content}>
                                <Text style={styles.note1}>Notification and Preference</Text>
                                <Image style={styles.pic1} source={require('C:/Users/J-STORE/Desktop/MyNjangiApp/arrow.png')}/>
                              </View>
                         </View>
                     </View>
                     <View style={styles.difobjects}>
                         <Text style={styles.fstElement}>Community Settings{'\n'}</Text>
                     </View>
                     <View style={styles.detail2}>
                          <View style={styles.userInfo}>
                                <Image style={styles.pic1} source={require('C:/Users/J-STORE/Desktop/MyNjangiApp/calender.png')}/>
                                    <View style={styles.content}>
                                      <Text style={styles.note1}>UpComming Activities</Text>
                                      <Image style={styles.pic1} source={require('C:/Users/J-STORE/Desktop/MyNjangiApp/arrow.png')}/>
                                    </View>
                          </View>
                          <View style={styles.userInfo}>
                                <Image style={styles.pic1} source={require('C:/Users/J-STORE/Desktop/MyNjangiApp/addmember.png')}/>
                                      <View style={styles.content}>
                                        <Text style={styles.note1}>Invite Freinds</Text>
                                        <Image style={styles.pic1} source={require('C:/Users/J-STORE/Desktop/MyNjangiApp/arrow.png')}/>
                                      </View>
                          </View>
                          <View style={styles.userInfo}>
                                <Image style={styles.pic1} source={require('C:/Users/J-STORE/Desktop/MyNjangiApp/contactUs.png')}/>
                                       <View style={styles.content}>
                                           <Text style={styles.note1}>Contact Us</Text>
                                           <Image style={styles.pic1} source={require('C:/Users/J-STORE/Desktop/MyNjangiApp/arrow.png')}/>
                                       </View>
                          </View>
                          <TouchableOpacity onPress={() => navigation.navigate('Admin_site')}>
                              <View style={styles.userInfo}>
                                    <Image style={styles.pic1} source={require('C:/Users/J-STORE/Desktop/MyNjangiApp/contactUs.png')}/>
                                    <View style={styles.content}>
                                      <Text style={styles.note1}>Admin Login</Text>
                                      <Image style={styles.pic1} source={require('C:/Users/J-STORE/Desktop/MyNjangiApp/arrow.png')}/>
                                    </View>
                              </View>
                          </TouchableOpacity>
                     </View>
             </View>

      </ScrollView>
    </SafeAreaView>
  );
}


const styles = StyleSheet.create({
    content:{
        flex:1,
        flexDirection:'row',
        justifyContent:'space-between'
        },
    detail2:{
            backgroundColor: 'white',
                      borderRadius: 12,
                      marginBottom: 16,
                      width: '95%',
                      height:'30%',
                      shadowColor: '#000',
                      shadowOffset: { width: 0, height: 2 },
                      shadowOpacity: 0.1,
                      shadowRadius: 4,
                      elevation: 1,
                      marginLeft:10,
                      marginRight:10
            },
    detail1:{
        backgroundColor: 'white',
                  borderRadius: 12,
                  marginBottom: 16,
                  width: '95%',
                  height:'25%',
                  shadowColor: '#000',
                  shadowOffset: { width: 0, height: 2 },
                  shadowOpacity: 0.1,
                  shadowRadius: 4,
                  elevation: 1,
                  marginLeft:10,
                  marginRight:10
        },
    note1:{
        color:'grey',
        fontWeight:'bold',
        fontSize:20
        },
    pic1:{
        height:30,
        width:30
        },
    userInfo:{
        flexDirection:'row',
        justifyContent:'center',
        margin:20
        },
    difobjects:{
         marginLeft:20,
         marginRight:20
        },
    fstElement:{
        fontWeight:'bold',
        fontSize:20
        },
    BtnMsg:{
        color:'white',
        fontWeight:'bold',
        fontSize:15,
        paddingTop:5
        },
    editBtn:{
         borderRadius:20,
         backgroundColor:'orange',
         width:100,
         height:30,
         alignItems:'center'

        },
    info:{
         alignItems:'center',
         width:'100%'
        },
    email:{
        color:'grey'
        },
    name:{
        fontWeight:'bold',
        fontSize:20
        },
    image:{
         flexDirection:'row',
         justifyContent:'space-between'
        },
    editLogo:{
         width:20,
         height:20
        },
    profileLogo:{
        marginTop:70,
         width:70,
         height:70,
         marginLeft:'43%'
        }
    })
