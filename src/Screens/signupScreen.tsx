import { View, Text, StyleSheet, SafeAreaView, Image, ScrollView,TouchableOpacity,Modal } from 'react-native';
import {useState} from 'react';

export default function Home() {
    const [showDescription, setShowDescription] = useState(false);
  return (
    <SafeAreaView style={styles.safeAreaView}>
      <ScrollView contentContainerStyle={styles.scrollView} vertical={true}>
        <View style={styles.main}>
          <View style={styles.images}>
                <View style={styles.ImgContainer}>
                      <Image
                         style={styles.logo1}
                         source={require('C:/Users/J-STORE/Desktop/MyNjangiApp/user.png')}
                      />
                      <Text style={styles.welcomeText}>Heyy Martial👋</Text>
                      <Text style={styles.subtitle}>Welcome Back !!</Text>
                </View>
             <Image
                   style={styles.logo2}
                   source={require('C:/Users/J-STORE/Desktop/MyNjangiApp/bell.png')}
             />
          </View>
          <Text style={styles.fstObject}>Tontine</Text>
          <ScrollView horizontal={true}>
             <View style={styles.tontineCard}>
                     <View style={styles.card}>
                                                <View>
                                                   <Image
                                                        style={styles.detail}
                                                        source={require('C:/Users/J-STORE/Desktop/MyNjangiApp/immobiler.png')}
                                                        />
                                                </View>
                                              <TouchableOpacity onPress={() => setShowDescription(true)}>
                                                  <Text style={styles.cardTitle}>Tontine Immobilière</Text>
                                                  <Text>Durée : 12 Séance</Text>
                                                  <Text>Date Début : 01-09-2025</Text>
                                                  <Text>Date Début : 01-09-2026</Text>
                                                  <View style={styles.foot}>
                                                        <Text style={styles.cardAmount}>50.000 Frs</Text>
                                                        <TouchableOpacity style={styles.Cardbutton}>
                                                             <Text style={styles.mainButton}>Join Now</Text>
                                                        </TouchableOpacity>
                                                  </View>
                                              </TouchableOpacity>
                                              <Modal
                                                 visible = {showDescription}
                                                 transparent={true}
                                                 animationType = "slide"
                                                 onRequestClose = {() => setShowDescription(false)}>
                                                    <View style={styles.popUp}>
                                                        <TouchableOpacity onPress={() => setShowDescription(false)}>
                                                          <View style={styles.logoexit}>
                                                           <Image style={styles.exit} source={require('C:/Users/J-STORE/Desktop/MyNjangiApp/exit.png')}/>
                                                          </View>
                                                        </TouchableOpacity>
                                                        <View style={styles.description}>
                                                          <Text style={styles.heading}>Description</Text>
                                                          <Text style={styles.descrip}>
                                                            Constitution du groupe : 25 personnes (souvent une communauté, une association, ou un groupe de confiance très soudé) se mettent d'accord sur un règlement intérieur.

                                                            Cotisation : Chaque mois, tous les membres versent 50 000 FCFA à un gestionnaire (le "président" de la tontine).

                                                            Distribution - Le "Tirage" : Chaque mois, la cagnotte de 1 250 000 FCFA est remise à un seul bénéficiaire.

                                                            Méthode d'attribution :

                                                            Tirage au sort : Méthode la plus équitable pour un premier cycle. Les noms des membres qui n'ont pas encore touché la cagnotte sont tirés au sort chaque mois.

                                                            Enchères/Prime : Pour déterminer un ordre de priorité. Les membres qui ont un besoin urgent (ex: pour signer un compromis de vente) proposent une prime (ex: 70 000 FCFA). Celui qui offre la prime la plus élevée remporte la cagnotte du mois, mais ne reçoit que 1 250 000 - 70 000 = 1 180 000 FCFA. La prime est partagée entre les autres membres ou reportée.
                                                          </Text>
                                                        </View>
                                                    </View>

                                              </Modal>
                     </View>

                                            <View style={styles.card}>
                                                         <View>
                                                              <Image
                                                                  style={styles.detail}
                                                                  source={require('C:/Users/J-STORE/Desktop/MyNjangiApp/commerce.png')}
                                                              />
                                                        </View>
                                                        <Text style={styles.cardTitle}>Tontine Commerciale</Text>
                                                        <Text>Durée : 100 Séance</Text>
                                                        <Text>Date Début : 02-03-2025</Text>
                                                         <Text>Date Début : 09-06-2025</Text>
                                                        <View style={styles.foot}>
                                                            <Text style={styles.cardAmount}>2.000 Frs</Text>
                                                            <TouchableOpacity style={styles.Cardbutton}>
                                                                 <Text style={styles.mainButton}>Join Now</Text>
                                                            </TouchableOpacity>
                                                        </View>
                                            </View>
             </View>
          </ScrollView>
        </View>
        <View style={styles.part2}>
           <Text style={styles.fstObject}>Caisse d'Epargne</Text>
                       <ScrollView horizontal={true}>
                           <View style={styles.caisseCard} >
                                <View style={styles.card1}>
                                  <View style={styles.img}>
                                     <Image
                                         style={styles.detail}
                                         source={require('C:/Users/J-STORE/Desktop/MyNjangiApp/scolaire.png')}
                                     />
                                  </View>
                                                      <Text style={styles.cardTitle}>Caisse Scolaire</Text>
                                                      <Text>Durée : 32 Séance</Text>
                                                      <Text>Date Début : 01-01-2025</Text>
                                                      <Text>Date Début : 01-09-2025</Text>
                                                      <View style={styles.info}>
                                                         <TouchableOpacity style={styles.CardbuttonC}>
                                                              <Text style={styles.mainButton}>Join Now</Text>
                                                         </TouchableOpacity>
                                                      </View>
                                </View>
                                <View style={styles.card1}>
                                 <View>
                                     <Image
                                           style={styles.detail}
                                           source={require('C:/Users/J-STORE/Desktop/MyNjangiApp/santé.png')}
                                     />
                                 </View>
                                                                   <Text style={styles.cardTitle}>Caisse Santé</Text>
                                                                   <Text>Durée : 32 Séance</Text>
                                                                   <Text>Date Début : 01-01-2025</Text>
                                                                    <Text>Date Début : 01-09-2025</Text>
                                                                   <View style={styles.info}>
                                                                     <TouchableOpacity style={styles.CardbuttonC}>
                                                                           <Text style={styles.mainButton}>Join Now</Text>
                                                                     </TouchableOpacity>
                                                                   </View>
                                </View>
                                <View style={styles.card1}>
                                 <View>
                                     <Image
                                         style={styles.detail}
                                         source={require('C:/Users/J-STORE/Desktop/MyNjangiApp/scolaire.png')}
                                     />
                                 </View>
                                                                                <Text style={styles.cardTitle}>Caisse Maladie</Text>
                                                                                <Text>Durée : 32 Séance</Text>
                                                                                <Text>Date Début : 01-01-2025</Text>
                                                                                 <Text>Date Début : 01-09-2025</Text>
                                                                                <View style={styles.info}>
                                                                                     <TouchableOpacity style={styles.CardbuttonC}>
                                                                                          <Text style={styles.mainButton}>Join Now</Text>
                                                                                     </TouchableOpacity>
                                                                                </View>
                                </View>
                           </View>

            </ScrollView>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
    exit:{
        width:50,
        height:50,
        marginLeft:350,
        marginBottom:20,
        },
    description:{
        marginBottom:40
        },
    descrip:{
        fontSize:17,
        },
    heading:{
         fontSize: 20,
         fontWeight: 'bold',
         textAlign: 'center',
         color: '#2d3748',
        },
  popUp:{
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    width:'90%',
    marginRight:20,
    marginLeft:20,
    marginTop:150,
    marginBottom:120,
    backgroundColor: 'white',
    borderRadius: 16,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: {
    width: 0,
    height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 5,
      },
  part2:{
       marginTop:-200
      },
  info:{
      alignItems:'flex-end',
      marginBottom:100
      },
  mainButton:{
      color:'white',
      fontSize:15,
      fontWeight:'bold'
      },
  foot:{
       flexDirection:'row',
       justifyContent:'space-between',
       marginTop:10
      },
  detail:{
       width:250,
       height:120,
       borderRadius:20,
       marginLeft:30,
       marginRight:100,
       marginBottom:20
      },
  tontineCard:{
      flexDirection:'row',
      marginTop:10,
      paddingRight:50,
      gap:20
      },
  CardbuttonC:{
      width:'35%',
      height:50,
      alignItems:'center',
      backgroundColor:'orange',
      borderRadius:25,
      alignItems:'center',
      justifyContent:'center',
      marginBottom:200
      },
  caisseCard:{
       flexDirection:'row',
       marginRight:60,
        marginTop:20,
        gap:20
  },
  card1:{
      backgroundColor: 'white',
             padding: 20,
             borderRadius: 12,
             marginBottom: 16,
             width: '30%',
             height:'50%',
             shadowColor: '#000',
             shadowOffset: { width: 0, height: 2 },
             shadowOpacity: 10,
             shadowRadius: 4,
             elevation: 20,
             justifyContent:'space-between'
      },
  Cardbutton:{
      backgroundColor:'orange',
      width:'50%',
      height:50,
      borderRadius:25,
      alignItems:'center',
      marginBottom:40,
      justifyContent:'center'
      },
  fstObject:{
       fontWeight:'bold',
       fontSize: 25,
      },
  ImgContainer:{
       alignItems:'center'
      },
  images:{
     flexDirection:'row',
     justifyContent:'space-between',
     alignItems:'center',
     width:'100%',
     paddingHorizontal:16
      },
  safeAreaView: {
    flex: 1,
    backgroundColor: '#f8f9fa',
  },
  scrollView: {
    flexGrow: 1,
    padding: 16,
  },
  logo1: {
    width: 50,
    height: 50,
    marginBottom: 20,
    marginTop: 2,
  },
  logo2: {
      width: 20,
      height: 30,
      marginBottom: 100,
    },
  welcomeText: {
    color: 'black',
    fontWeight: 'bold',
    fontSize: 12,
    marginBottom: 10,
    textAlign: 'center',
  },
  subtitle: {
    color: 'grey',
    fontSize: 12,
    textAlign: 'center',
    marginBottom: 10,
  },
  card: {
    backgroundColor: 'white',
    padding: 20,
    borderRadius: 12,
    marginBottom: 16,
    width: '45%',
    height:'55%',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 10,
    shadowRadius: 4,
    elevation: 20,
    justifyContent:'space-between'
  },
  cardTitle: {
    fontWeight: 'bold',
    fontSize: 18,
    marginBottom: 10,
    marginTop:10
  },
  cardAmount: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#3b82f6',
  },
});