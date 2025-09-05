import { View, Text, StyleSheet, SafeAreaView, Image, ScrollView, TouchableOpacity, Modal } from 'react-native';
import { useState } from 'react';

export default function Home() {
  const [showDescription, setShowDescription] = useState(false);
  const [activeTontine, setActiveTontine] = useState(null);
  const [balanceVisible, setBalanceVisible] = useState(false);

  // Tontine data
  const tontines = [
    {
      id: 1,
      title: "Tontine Immobilière",
      image: require('C:/Users/J-STORE/Desktop/MyNjangiApp/immobiler.png'),
      duration: "12 Séances",
      startDate: "01-09-2025",
      endDate: "01-09-2026",
      amount: "50.000 Frs",
      description: "Constitution du groupe : 25 personnes (souvent une communauté, une association, ou un groupe de confiance très soudé) se mettent d'accord sur un règlement intérieur. Cotisation : Chaque mois, tous les membres versent 50 000 FCFA à un gestionnaire (le 'président' de la tontine)."
    },
    {
      id: 2,
      title: "Tontine Commerciale",
      image: require('C:/Users/J-STORE/Desktop/MyNjangiApp/commerce.png'),
      duration: "100 Séances",
      startDate: "02-03-2025",
      endDate: "09-06-2025",
      amount: "2.000 Frs",
      description: "Description de la tontine commerciale..."
    }
  ];

  // Savings data
  const savings = [
    {
      id: 1,
      title: "Caisse Scolaire",
      image: require('C:/Users/J-STORE/Desktop/MyNjangiApp/scolaire.png'),
      duration: "32 Séances",
      startDate: "01-01-2025",
      endDate: "01-09-2025"
    },
    {
      id: 2,
      title: "Caisse Santé",
      image: require('C:/Users/J-STORE/Desktop/MyNjangiApp/santé.png'),
      duration: "32 Séances",
      startDate: "01-01-2025",
      endDate: "01-09-2025"
    },
    {
      id: 3,
      title: "Caisse Maladie",
      image: require('C:/Users/J-STORE/Desktop/MyNjangiApp/scolaire.png'),
      duration: "32 Séances",
      startDate: "01-01-2025",
      endDate: "01-09-2025"
    }
  ];

  const openDescription = (tontine) => {
    setActiveTontine(tontine);
    setShowDescription(true);
  };

  return (
    <SafeAreaView style={styles.safeAreaView}>
      <ScrollView contentContainerStyle={styles.scrollView}>
        {/* Header */}
        <View style={styles.header}>
          <View style={styles.userInfo}>
            <Image
              style={styles.userIcon}
              source={require('C:/Users/J-STORE/Desktop/MyNjangiApp/user.png')}
            />
            <View>
              <Text style={styles.welcomeText}>Heyy Martial 👋</Text>
              <Text style={styles.subtitle}>Welcome Back !!</Text>
            </View>
          </View>

          <View style={styles.notificationSection}>
            <Image
              style={styles.bellIcon}
              source={require('C:/Users/J-STORE/Desktop/MyNjangiApp/bell.png')}
            />


            <View style={styles.balanceContainer}>
              <TouchableOpacity
                onPress={() => setBalanceVisible(!balanceVisible)}
                style={styles.eyeButton}
              >
                <Image
                  style={styles.eyeIcon}
                  source={balanceVisible ? require('C:/Users/J-STORE/Desktop/MyNjangiApp/eye-open.png') : require('C:/Users/J-STORE/Desktop/MyNjangiApp/eye-close.png')}
                />
              </TouchableOpacity>

              <Text style={styles.balanceText}>
                {balanceVisible ? '750.000 FCFA' : '••••••••'}
              </Text>
            </View>
          </View>
        </View>


        <Text style={styles.sectionTitle}>Tontine</Text>
        <ScrollView horizontal={true} showsHorizontalScrollIndicator={false}>
          <View style={styles.cardContainer}>
            {tontines.map(tontine => (
              <View key={tontine.id} style={styles.card}>
                <Image style={styles.cardImage} source={tontine.image} />
                <Text style={styles.cardTitle}>{tontine.title}</Text>
                <Text>Durée : {tontine.duration}</Text>
                <Text>Date Début : {tontine.startDate}</Text>
                <Text>Date Fin : {tontine.endDate}</Text>
                <View style={styles.cardFooter}>
                  <Text style={styles.cardAmount}>{tontine.amount}</Text>
                  <TouchableOpacity
                    style={styles.joinButton}
                    onPress={() => openDescription(tontine)}
                  >
                    <Text style={styles.joinButtonText}>Join Now</Text>
                  </TouchableOpacity>
                </View>
              </View>
            ))}
          </View>
        </ScrollView>

        {/* Savings Section */}
        <Text style={styles.sectionTitle}>Caisse d'Epargne</Text>
        <ScrollView horizontal={true} showsHorizontalScrollIndicator={false}>
          <View style={styles.cardContainer}>
            {savings.map(saving => (
              <View key={saving.id} style={styles.savingsCard}>
                <Image style={styles.cardImage} source={saving.image} />
                <Text style={styles.cardTitle}>{saving.title}</Text>
                <Text>Durée : {saving.duration}</Text>
                <Text>Date Début : {saving.startDate}</Text>
                <Text>Date Fin : {saving.endDate}</Text>
                <View style={styles.savingsCardFooter}>
                  <TouchableOpacity style={styles.joinButtonSecondary}>
                    <Text style={styles.joinButtonText}>Join Now</Text>
                  </TouchableOpacity>
                </View>
              </View>
            ))}
          </View>
        </ScrollView>

        {/* Description Modal */}
        <Modal
          visible={showDescription}
          transparent={true}
          animationType="slide"
          onRequestClose={() => setShowDescription(false)}
        >
          <View style={styles.modalOverlay}>
            <View style={styles.modalContent}>
              <TouchableOpacity
                style={styles.closeButton}
                onPress={() => setShowDescription(false)}
              >
                <Image
                  style={styles.closeIcon}
                  source={require('C:/Users/J-STORE/Desktop/MyNjangiApp/exit.png')}
                />
              </TouchableOpacity>

              <Text style={styles.modalTitle}>Description</Text>
              <ScrollView style={styles.descriptionScroll}>
                <Text style={styles.descriptionText}>
                  {activeTontine?.description || "No description available."}
                </Text>
              </ScrollView>
            </View>
          </View>
        </Modal>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeAreaView: {
    flex: 1,
    backgroundColor: '#f8f9fa',
  },
  scrollView: {
    padding: 16,
    paddingBottom: 40,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 24,
  },
  userInfo: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  userIcon: {
    width: 50,
    height: 50,
    marginRight: 12,
  },
  welcomeText: {
    fontWeight: 'bold',
    fontSize: 16,
    color: '#333',
  },
  subtitle: {
    color: '#666',
    fontSize: 14,
  },
  notificationSection: {
    alignItems: 'flex-end',
  },
  bellIcon: {
    width: 24,
    height: 24,
    marginBottom: 8,
  },
  balanceContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#f1f5f9',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 20,
  },
  eyeButton: {
    marginRight: 6,
  },
  eyeIcon: {
    width: 20,
    height: 20,
    tintColor: '#64748b',
  },
  balanceText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#334155',
  },
  sectionTitle: {
    fontWeight: 'bold',
    fontSize: 22,
    marginBottom: 16,
    color: '#2d3748',
  },
  cardContainer: {
    flexDirection: 'row',
    marginBottom: 24,
  },
  card: {
    backgroundColor: 'white',
    padding: 16,
    borderRadius: 12,
    width: 280,
    marginRight: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  savingsCard: {
    backgroundColor: 'white',
    padding: 16,
    borderRadius: 12,
    width: 220,
    marginRight: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  cardImage: {
    width: '100%',
    height: 120,
    borderRadius: 8,
    marginBottom: 12,
  },
  cardTitle: {
    fontWeight: 'bold',
    fontSize: 18,
    marginBottom: 8,
    color: '#2d3748',
  },
  cardFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 16,
  },
  savingsCardFooter: {
    alignItems: 'flex-end',
    marginTop: 16,
  },
  cardAmount: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#3b82f6',
  },
  joinButton: {
    backgroundColor: '#f97316',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
  },
  joinButtonSecondary: {
    backgroundColor: '#3b82f6',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
  },
  joinButtonText: {
    color: 'white',
    fontWeight: 'bold',
  },
  modalOverlay: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
  },
  modalContent: {
    backgroundColor: 'white',
    borderRadius: 16,
    padding: 24,
    width: '90%',
    maxHeight: '80%',
  },
  closeButton: {
    alignSelf: 'flex-end',
    marginBottom: 16,
  },
  closeIcon: {
    width: 24,
    height: 24,
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 16,
    color: '#2d3748',
  },
  descriptionScroll: {
    maxHeight: '80%',
  },
  descriptionText: {
    fontSize: 16,
    lineHeight: 24,
    color: '#4a5568',
  },
});