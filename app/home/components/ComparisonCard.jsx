import { Dimensions, StyleSheet, Text, View } from 'react-native';

const { width: screenWidth } = Dimensions.get('window');

const ComparisonCard = () => {
  return (
    <View style={styles.container}>
      {/* Header */}
      <Text style={styles.title}>Jet vs Car Comparison</Text>
      
      {/* Comparison Section */}
      <View style={styles.comparisonContainer}>
        {/* Private Jet */}
        <View style={[styles.comparisonCard, styles.jetCard]}>
          <Text style={styles.icon}>✈️</Text>
          <Text style={styles.cardSubtitle}>1 Private Jet Flight</Text>
          <Text style={[styles.emissionValue, styles.jetValue]}>3.2 tons CO₂</Text>
          <Text style={styles.cardNote}>(NY to LA)</Text>
        </View>
        
        {/* Average Car */}
        <View style={[styles.comparisonCard, styles.carCard]}>
          <Text style={styles.icon}>🚗</Text>
          <Text style={styles.cardSubtitle}>Average Car</Text>
          <Text style={[styles.emissionValue, styles.carValue]}>4.6 tons CO₂</Text>
          <Text style={styles.cardNote}>(For entire year)</Text>
        </View>
      </View>
      
      {/* Description */}
      <Text style={styles.description}>
        A single cross-country private jet flight produces about the same emissions an 
        average car in an entire year
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'white',
    padding: 20,
    paddingTop: 60,
  },
  title: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 24,
    textAlign: 'center',
  },
  comparisonContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 24,
    paddingHorizontal: 4,
  },
  comparisonCard: {
    alignItems: 'center',
    borderRadius: 12,
    paddingVertical: 16,
    paddingHorizontal: 12,
    flex: 1,
    marginHorizontal: 6,
  },
  jetCard: {
    backgroundColor: '#EBF4FF',
  },
  carCard: {
    backgroundColor: '#E6FFFA',
  },
  icon: {
    fontSize: 28,
    marginBottom: 8,
  },
  cardSubtitle: {
    fontSize: 12,
    color: '#666',
    marginBottom: 6,
    textAlign: 'center',
  },
  emissionValue: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 2,
  },
  jetValue: {
    color: '#3B82F6',
  },
  carValue: {
    color: '#10B981',
  },
  cardNote: {
    fontSize: 12,
    color: '#888',
    textAlign: 'center',
  },
  description: {
    fontSize: 14,
    color: '#666',
    lineHeight: 20,
    textAlign: 'left',
    paddingHorizontal: 4,
  },
});

export default ComparisonCard;