import {View, Text,Alert, StyleSheet,SafeAreaView,TextInput,TouchableOpacity,Image,ScrollView} from 'react-native';
import {useState} from 'react';
import DatePicker from 'react-native-date-picker';




export default function add_Tontine(){

const [tname, setTname] = useState('');
const [cAmount, setCAmount] = useState('');
const [sessionN, setSessionN] = useState('');
const [startingD,setstartingD] = useState('');
const [endingD, setendingD] = useState('');
const [description, setdescription] = useState('');
const handleSubmit = () => {
    if(!tname || !cAmount || !sessionN || !startingD || !endingD || !description){
        Alert.alert('Error', 'Please fill in your feilds');
        return;
        }

    };


      return(
            <SafeAreaView>
               <Image style={styles.fstImg} source={require('C:/Users/J-STORE/Desktop/MyNjangiApp/font2.png')}/>
                 <ScrollView vertical={true}>
                  <View style={styles.main}>
                      <View style={styles.feilds}>
                             <Text style={[styles.label, {marginLeft: 5}]}>Name</Text>
                             <TextInput
                                style={styles.textZone}
                                value = {tname}
                                onChangeText = {(text) =>setTname(text)}
                                placeholder="Enter your Tontine Label"
                             />
                      </View>
                      <View style={styles.feilds} >
                             <Text style={[styles.label, {marginLeft: 5}]}>Amount</Text>
                             <TextInput
                                style={styles.textZone}
                                value = {cAmount}
                                onChangeText = {(text) => setCAmount(text)}
                                placeholder="Amount to be contributed"
                             />
                      </View>
                      <View style={styles.feilds} >
                             <Text style={[styles.label, {marginLeft: 5}]}>Session</Text>
                             <TextInput
                                style={styles.textZone}
                                value = {sessionN}
                                onChangeText = {(text) => setSessionN(text)}
                                placeholder="Enter the number of Sessions"
                             />
                      </View>
                      <View style={styles.feilds} >
                             <Text style={[styles.label, {marginLeft: 5}]}>Starting</Text>
                             <TextInput
                                style={styles.textZone}
                                value = {startingD}
                                onChangeText = {(text) => setstartingD(text)}
                                placeholder="Enter the starting Date "
                             />
                      </View>
                      <View style={styles.feilds} >
                             <Text style={[styles.label, {marginLeft: 5}]}>Ending</Text>
                             <TextInput
                                style={styles.textZone}
                                value = {endingD}
                                onChangeText = {(text) => setendingD(text)}
                                placeholder="Enter the ending Date"
                             />
                      </View>
                      <View style={styles.feilds} >
                             <Text style={[styles.label, {marginLeft: 5}]}>Descrip</Text>
                             <TextInput
                                style={styles.textZone}
                                value = {description}
                                onChangeText = {(text) => setdescription(text)}
                                placeholder="Enter the ending Date"
                                multiline={true}
                             />
                      </View>
                             <TouchableOpacity style={styles.btn} onPress = {handleSubmit}>
                                                   <Text style={styles.textBtn}>Create Tontine</Text>
                             </TouchableOpacity>
                  </View>
               </ScrollView>
            </SafeAreaView>
          );
    }

const styles = StyleSheet.create({
        textBtn:{
             color:'white',
             fontWeight:'bold',
             fontSize:20
            },
        btn:{
             width:'80%',
             height:50,
             backgroundColor:'#D1D6A7',
             alignItems:'center',
             justifyContent:'center',
             flex:1,
             marginTop:10,
             borderRadius:25,
             borderShadow:'grey',
             shadowOpacity:4

            },
        label:{

            },
        feilds:{
            flex:1,
             flexDirection:'row',
             justifyContent:'space-between',
             marginLeft:10
            },
        textZone:{
             borderWidth:1,
             borderColor:'grey',
             borderRadius : 15,
             width:'80%',
             height:50,
             marginTop:21,
             marginLeft:10


            },
        main:{
             marginTop:20,
             justifyContent : 'center',
             alignItems:'center'
            },
        fstImg:{
             width:'100%',
             height:'40%',
             borderBottomLeftRadius:25,
             borderBottomRightRadius:25
            },
        SafeAreaView:{
             backgroundColor : '#FFBF00',
            },

    })