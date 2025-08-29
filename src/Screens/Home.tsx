import { View, Text, StyleSheet, SafeAreaView, Image, ScrollView,TouchableOpacity } from 'react-native';

export default function Home() {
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