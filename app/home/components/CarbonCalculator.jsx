import { Ionicons } from '@expo/vector-icons';
import { useState } from 'react';
import {
    FlatList,
    Modal,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from 'react-native';

const CarbonCalculator = () => {
  const [mileage, setMileage] = useState('120000');
  const [flights, setFlights] = useState('4');
  const [household, setHousehold] = useState('Single person apartment');
  const [showHouseholdModal, setShowHouseholdModal] = useState(false);
  const [result, setResult] = useState({
    jet: '3.2 tons CO₂',
    car: '6.3 tons CO₂',
    message: 'You produce the same emissions in a year as a billionaire does in 3 hours'
  });

  const householdOptions = [
    'Single person apartment',
    'Small family home',
    'Large family home',
    'Mansion',
  ];

  const calculateEmissions = () => {
    // Simple calculation logic
    const jetEmissions = (parseInt(flights) * 0.8).toFixed(1);
    const carEmissions = (parseInt(mileage) / 20000).toFixed(1);
    
    setResult({
      jet: `${jetEmissions} tons CO₂`,
      car: `${carEmissions} tons CO₂`,
      message: 'You produce the same emissions in a year as a billionaire does in 3 hours'
    });
  };

  return (
    <View style={styles.section}>
      <Text style={styles.sectionTitle}>Jet vs Your Carbon Comparison</Text>
      <View style={styles.card}>
        <Text style={styles.subtitle}>Enter your driving annual mileage</Text>
        <TextInput
          style={styles.input}
          value={mileage}
          onChangeText={setMileage}
          placeholder="120000"
          keyboardType="numeric"
        />
        
        <Text style={styles.subtitle}>Number of flights you take per year</Text>
        <TextInput
          style={styles.input}
          value={flights}
          onChangeText={setFlights}
          placeholder="4"
          keyboardType="numeric"
        />
        
        <Text style={styles.subtitle}>Select a typical household</Text>
        <TouchableOpacity 
          style={styles.dropdown}
          onPress={() => setShowHouseholdModal(true)}
        >
          <Text style={styles.dropdownText}>{household}</Text>
          <Ionicons name="chevron-down" size={20} color="#666" />
        </TouchableOpacity>
        
        <View style={styles.resultContainer}>
          <View style={styles.resultRow}>
            <View style={styles.resultItem}>
              <Text style={styles.resultLabel}>A Private Jet</Text>
              <Text style={styles.resultValue}>{result.jet}</Text>
              <Text style={styles.resultSubtext}>Per Flight</Text>
            </View>
            <View style={styles.resultItem}>
              <Text style={styles.resultLabel}>Your Activities</Text>
              <Text style={styles.resultValue}>{result.car}</Text>
              <Text style={styles.resultSubtext}>Per Year</Text>
            </View>
          </View>
          
          <View style={styles.messageContainer}>
            <Ionicons name="checkmark-circle" size={20} color="#4CAF50" />
            <Text style={styles.messageText}>{result.message}</Text>
          </View>
          
          <TouchableOpacity style={styles.shareButton} onPress={calculateEmissions}>
            <Text style={styles.shareButtonText}>Share this Stat</Text>
          </TouchableOpacity>
        </View>
      </View>
      
      <Modal
        visible={showHouseholdModal}
        transparent={true}
        animationType="slide"
        onRequestClose={() => setShowHouseholdModal(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>Select Household Type</Text>
            <FlatList
              data={householdOptions}
              keyExtractor={(item) => item}
              renderItem={({ item }) => (
                <TouchableOpacity
                  style={styles.modalOption}
                  onPress={() => {
                    setHousehold(item);
                    setShowHouseholdModal(false);
                  }}
                >
                  <Text style={styles.modalOptionText}>{item}</Text>
                  {household === item && (
                    <Ionicons name="checkmark" size={20} color="#1a4a3a" />
                  )}
                </TouchableOpacity>
              )}
            />
            <TouchableOpacity
              style={styles.modalCloseButton}
              onPress={() => setShowHouseholdModal(false)}
            >
              <Text style={styles.modalCloseText}>Close</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </View>
  );
};

const styles = StyleSheet.create({
  section: {
    padding: 20,
    paddingTop: 0,
  },
  sectionTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 15,
  },
  card: {
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 20,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  subtitle: {
    fontSize: 14,
    color: '#333',
    marginBottom: 8,
    marginTop: 12,
  },
  input: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 16,
    backgroundColor: '#f9f9f9',
  },
  dropdown: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 10,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#f9f9f9',
  },
  dropdownText: {
    fontSize: 16,
    color: '#333',
  },
  resultContainer: {
    marginTop: 20,
    paddingTop: 20,
    borderTopWidth: 1,
    borderTopColor: '#f0f0f0',
  },
  resultRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginBottom: 20,
  },
  resultItem: {
    alignItems: 'center',
    flex: 1,
  },
  resultLabel: {
    fontSize: 12,
    color: '#666',
    marginBottom: 5,
  },
  resultValue: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 2,
  },
  resultSubtext: {
    fontSize: 10,
    color: '#666',
  },
  messageContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#f0f8f0',
    padding: 12,
    borderRadius: 8,
    marginBottom: 15,
  },
  messageText: {
    flex: 1,
    fontSize: 12,
    color: '#2d5016',
    marginLeft: 8,
    lineHeight: 16,
  },
  shareButton: {
    backgroundColor: '#FF8C00',
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: 'center',
  },
  shareButtonText: {
    color: 'white',
    fontSize: 14,
    fontWeight: '600',
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContent: {
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 20,
    width: '80%',
    maxHeight: '60%',
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 15,
    textAlign: 'center',
  },
  modalOption: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  modalOptionText: {
    fontSize: 16,
    color: '#333',
  },
  modalCloseButton: {
    backgroundColor: '#1a4a3a',
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 15,
  },
  modalCloseText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
  },
});

export default CarbonCalculator;