import React, { useState, useEffect } from 'react';
import { View, Text,Image, SafeAreaView, ScrollView, StyleSheet, TouchableOpacity, Modal, Alert } from 'react-native';
import { Calendar } from 'react-native-calendars';

const data = [
  {id: 1, name: 'Date', value: '2025-09-04'},
  {id: 2, name: 'Tontine id', value: '05'},
  {id: 3, name: 'Session N°', value: '01'},
  {id: 4, name: 'Montant', value: '20.000Frs'},
];
const hist = [
    {id:1 , name:'Session N°', value:'04'},
    ];

export default function Credit() {
  const [selected, setSelected] = useState('');
  const [showCalendar, setShowCalendar] = useState(false);
  const [showDetail, setShowDetail] = useState(false);

  useEffect(() => {
    const dateItem = data.find(item => item.name === 'Date');
    if (dateItem && dateItem.value) {
      setSelected(dateItem.value);
    }
  }, []);
  const handlePayment = () => {
    Alert.alert('Payment','Do you want to make payment?',
      [
        {
          text: 'Cancel',
          style: 'cancel'
        },
        {
          text: 'Continue',
          onPress: () => Alert.alert('Payment Done', 'Your payment has being proceed successfully!')
        }
      ]
    );
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView>
        <View style={styles.body}>
          <View style={styles.part1}>
            <Text style={styles.fstText}>Up-Comming</Text>
          </View>

          <View style={styles.part2}>
            {data.map((item) => (
              <View key={item.id} style={styles.part2data}>
                <Text style={styles.dataName}>{item.name}</Text>
                <Text style={styles.dataValue}>{item.value}</Text>
              </View>
            ))}

            <View style={styles.part2data}>
              <Text style={styles.dataName}>Status</Text>
              <TouchableOpacity style={styles.btn} onPress={handlePayment}>
                <Text style={styles.mainbtn}>Make Payment</Text>
              </TouchableOpacity>
            </View>
          </View>

          <View style={styles.part3}>
            <TouchableOpacity onPress={() => setShowCalendar(true)}>
              <Text style={styles.calender}>View Calendar</Text>
            </TouchableOpacity>
          </View>

          <Modal
            visible={showCalendar}
            animationType="slide"
            transparent={true}
            onRequestClose={() => setShowCalendar(false)}
          >
            <View style={styles.modalContainer}>
              <View style={styles.modalContent}>
                <Text style={styles.modalTitle}>Tontine Date</Text>

                <Calendar
                  current={selected}
                  markedDates={{
                    [selected]: {
                      selected: true,
                      disableTouchEvent: true,
                      selectedColor: '#4361ee',
                      selectedTextColor: 'white'
                    }
                  }}
                  theme={{
                    selectedDayBackgroundColor: '#4361ee',
                    todayTextColor: '#4361ee',
                    arrowColor: '#4361ee',
                    monthTextColor: '#4361ee',
                    textDayFontWeight: '400',
                    textMonthFontWeight: 'bold',
                    textDayHeaderFontWeight: '500',
                  }}
                />

                <TouchableOpacity
                  style={styles.closeButton}
                  onPress={() => setShowCalendar(false)}
                >
                  <Text style={styles.closeButtonText}>Close</Text>
                </TouchableOpacity>
              </View>
            </View>
          </Modal>
           <View style={styles.part1}>
                <Text style={styles.fstText}>Historical</Text>
           </View>
          <TouchableOpacity onPress = {() => setShowDetail(true)}>
              <View style={styles.part2}>
                  <View style={styles.part2data_foot}>
                    <Text style={styles.dataName}>Session N°</Text>
                    <Text style={styles.dataValue}>04</Text>
                  </View>
                <View style={styles.part2data_foot}>
                  <Text style={styles.dataName}>Status</Text>
                  <Image style={{width:30,height:30}} source={require('C:/Users/J-STORE/Desktop/MyNjangiApp/green_cross.png')}/>
                </View>
              </View>
          </TouchableOpacity>
          <TouchableOpacity onPress = {() => setShowDetail(true)}>
              <View style={styles.part2}>
                  <View style={styles.part2data_foot}>
                    <Text style={styles.dataName}>Session N°</Text>
                    <Text style={styles.dataValue}>03</Text>
                  </View>
                <View style={styles.part2data_foot}>
                  <Text style={styles.dataName}>Status</Text>
                  <Image style={{width:30,height:30}} source={require('C:/Users/J-STORE/Desktop/MyNjangiApp/green_cross.png')}/>
                </View>
              </View>
          </TouchableOpacity>
          <TouchableOpacity onPress = {() => setShowDetail(true)}>
              <View style={styles.part2}>
                  <View style={styles.part2data_foot}>
                    <Text style={styles.dataName}>Session N°</Text>
                    <Text style={styles.dataValue}>02</Text>
                  </View>
                <View style={styles.part2data_foot}>
                  <Text style={styles.dataName}>Status</Text>
                  <Image style={{width:30,height:30}} source={require('C:/Users/J-STORE/Desktop/MyNjangiApp/red_cross.png')}/>
                </View>
              </View>
          </TouchableOpacity>
          <TouchableOpacity onPress = {() => setShowDetail(true)}>
              <View style={styles.part2}>
                  <View style={styles.part2data_foot}>
                    <Text style={styles.dataName}>Session N°</Text>
                    <Text style={styles.dataValue}>01</Text>
                  </View>
                <View style={styles.part2data_foot}>
                  <Text style={styles.dataName}>Status</Text>
                  <Image style={{width:30,height:30}} source={require('C:/Users/J-STORE/Desktop/MyNjangiApp/green_cross.png')}/>
                </View>
              </View>
          </TouchableOpacity>
          <Modal
            visible={showDetail}
            animationType="slide"
            transparent={true}
            onRequestClose={() => setShowDetail(false)}
          >
          <View style={styles.popMsg}>
              <View>
                <Text>Bonjour</Text>
                <Text>Bonjour</Text>
                <Text>Bonjour</Text>
                <Text>Bonjour</Text>
                <Text>Bonjour</Text>
                <Text>Bonjour</Text>
                <Text>Bonjour</Text>
                <Text>Bonjour</Text>
              </View>
                <TouchableOpacity style={styles.closeButton} onPress = {() =>setShowDetail(false)}>
                  <Text style={styles.closeButtonText}>Close</Text>
                </TouchableOpacity>
         </View>

          </Modal>

        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  popMsg:{
    marginTop: 400,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: '#e2e8f0',
    width: '100%',
    borderRadius: 16,
    backgroundColor: 'white',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2
    },
    shadowOpacity: 5,
    shadowRadius: 10,
    elevation: 20,
    paddingVertical: 16,
   },
  part2data_foot: {
      flex: 1,
      flexDirection: 'row',
      justifyContent: 'space-between',
      marginTop: 5,
      marginBottom: 12,
      marginRight: 20,
      marginLeft: 20,
      alignItems: 'center',
    },
  safeArea: {
    flex: 1,
    backgroundColor: '#f0f4f8',
  },
  body: {
    padding: 16,
  },
  part1: {
    marginTop: 20,
    marginBottom: 10,
  },
  fstText: {
    marginLeft: 10,
    marginRight: 10,
    fontWeight: 'bold',
    fontSize: 24,
    color: '#2d3748',
  },
  part2: {
    marginTop: 20,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: '#e2e8f0',
    width: '100%',
    borderRadius: 16,
    backgroundColor: 'white',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2
    },
    shadowOpacity: 5,
    shadowRadius: 10,
    elevation: 20,
    paddingVertical: 16,
  },
  part2data: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 12,
    marginBottom: 12,
    marginRight: 20,
    marginLeft: 20,
    alignItems: 'center',
  },
  dataName: {
    fontSize: 16,
    fontWeight: '500',
    color: '#4a5568',
  },
  dataValue: {
    fontSize: 16,
    fontWeight: '600',
    color: '#2d3748',
  },
  btn: {
    backgroundColor: '#f97316',
    width: 150,
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 20,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.2,
    shadowRadius: 2,
    elevation: 2,
  },
  mainbtn: {
    color: 'white',
    fontWeight: 'bold',
  },
  part3: {
    alignItems: 'center',
    marginBottom: 20,
  },
  calender: {
    color: '#1623CC',
    fontSize: 16,
    fontWeight: '600',
  },
  modalContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
  },
  modalContent: {
    backgroundColor: 'white',
    borderRadius: 16,
    padding: 20,
    width: '90%',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 5,
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 16,
    textAlign: 'center',
    color: '#2d3748',
  },
  closeButton: {
    backgroundColor: '#4361ee',
    borderRadius: 8,
    padding: 12,
    marginTop: 16,
    alignItems: 'center',
  },
  closeButtonText: {
    color: 'white',
    fontWeight: '600',
    fontSize: 16,
  },
  selectedDateContainer: {
    backgroundColor: 'white',
    borderRadius: 10,
    padding: 16,
    marginTop: 16,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  selectedDateText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#4361ee',
  },
});