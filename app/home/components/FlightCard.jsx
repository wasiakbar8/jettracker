import { Ionicons } from '@expo/vector-icons';
import { StyleSheet, Text, View } from 'react-native';

const FlightCard = ({ flight }) => {
  return (
    <View style={styles.card}>
      <View style={styles.header}>
        <View style={styles.aircraftInfo}>
          <Text style={styles.registration}>{flight.registration}</Text>
          <Text style={styles.model}>{flight.manufacturer} {flight.model}</Text>
        </View>
        <View style={styles.durationContainer}>
          <Text style={styles.duration}>{flight.duration}</Text>
        </View>
      </View>
      
      <View style={styles.routeContainer}>
        <View style={styles.routePoint}>
          <Ionicons name="airplane" size={16} color="#1a4a3a" />
          <Text style={styles.routeText}>{flight.from}</Text>
        </View>
        <View style={styles.routeLine} />
        <View style={styles.routePoint}>
          <Ionicons name="location" size={16} color="#1a4a3a" />
          <Text style={styles.routeText}>{flight.to}</Text>
        </View>
      </View>
      
      <View style={styles.detailsContainer}>
        <View style={styles.detailRow}>
          <Text style={styles.detailLabel}>Distance:</Text>
          <Text style={styles.detailValue}>{flight.distance}</Text>
        </View>
        <View style={styles.detailRow}>
          <Text style={styles.detailLabel}>CO₂ Emitted:</Text>
          <Text style={styles.detailValue}>Data not available</Text>
        </View>
        <View style={styles.detailRow}>
          <Text style={styles.detailLabel}>Jet A Burned:</Text>
          <Text style={styles.detailValue}>{flight.emissions}</Text>
        </View>
        <View style={styles.detailRow}>
          <Text style={styles.detailLabel}>Drive time:</Text>
          <Text style={styles.detailValue}>{flight.driveTime}</Text>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 16,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  aircraftInfo: {
    flex: 1,
  },
  registration: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 2,
  },
  model: {
    fontSize: 14,
    color: '#666',
  },
  durationContainer: {
    backgroundColor: '#FF4444',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
  },
  duration: {
    color: 'white',
    fontSize: 14,
    fontWeight: 'bold',
  },
  routeContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  routePoint: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  routeText: {
    marginLeft: 8,
    fontSize: 12,
    color: '#333',
    fontWeight: '500',
  },
  routeLine: {
    height: 2,
    backgroundColor: '#e0e0e0',
    flex: 0.3,
    marginHorizontal: 10,
  },
  detailsContainer: {
    gap: 8,
  },
  detailRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  detailLabel: {
    fontSize: 14,
    color: '#666',
    flex: 1,
  },
  detailValue: {
    fontSize: 14,
    color: '#333',
    fontWeight: '500',
  },
});

export default FlightCard;