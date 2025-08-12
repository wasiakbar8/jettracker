import { Ionicons } from '@expo/vector-icons';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

const AircraftCard = ({ aircraft }) => {
  const getStatusIcon = () => {
    if (aircraft.status === 'Account required') {
      return <Ionicons name="lock-closed" size={16} color={aircraft.statusColor} />;
    }
    return null;
  };

  const getRankIcon = (registration) => {
    switch (registration) {
      case 'N628TS':
        return '1';
      case 'N721MM':
        return '2';
      case 'G-GLAB':
        return '3';
      default:
        return '1';
    }
  };

  return (
    <TouchableOpacity style={styles.card}>
      <View style={styles.cardHeader}>
        <View style={styles.rankContainer}>
          <Text style={styles.rankNumber}>{getRankIcon(aircraft.registration)}</Text>
        </View>
        <View style={styles.aircraftInfo}>
          <View style={styles.registrationRow}>
            <Text style={styles.registration}>{aircraft.registration}</Text>
            <Text style={styles.manufacturer}>{aircraft.manufacturer} ({aircraft.model.split(' ')[0]})</Text>
          </View>
          <Text style={styles.model}>{aircraft.model}</Text>
        </View>
      </View>
      
      <View style={styles.statsRow}>
        <View style={styles.statItem}>
          <Text style={styles.statValue}>{aircraft.emissions}</Text>
          <Text style={styles.statLabel}>Likely Owner</Text>
        </View>
        <View style={styles.statItem}>
          <Text style={styles.statValue}>{aircraft.flights}</Text>
          <Text style={styles.statLabel}>Flts</Text>
        </View>
        <View style={styles.statItem}>
          <Text style={styles.statValue}>{aircraft.avgHours}</Text>
          <Text style={styles.statLabel}>Hrs Hour Avg</Text>
        </View>
      </View>
      
      <View style={styles.statusContainer}>
        {getStatusIcon()}
        <Text style={[styles.statusText, { color: aircraft.statusColor }]}>
          {aircraft.status}
        </Text>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: { marginTop:12,
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  cardHeader: {
    flexDirection: 'row',
    marginBottom: 12,
  },
  rankContainer: {
    backgroundColor: '#FF8C00',
    width: 28,
    height: 28,
    borderRadius: 14,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  rankNumber: {
    color: 'white',
    fontSize: 14,
    fontWeight: 'bold',
  },
  aircraftInfo: {
    flex: 1,
  },
  registrationRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 2,
  },
  registration: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
    marginRight: 8,
  },
  manufacturer: {
    fontSize: 12,
    color: '#666',
    backgroundColor: '#f0f0f0',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 4,
  },
  model: {
    fontSize: 14,
    color: '#666',
  },
  statsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  statItem: {
    alignItems: 'center',
    flex: 1,
  },
  statValue: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 2,
  },
  statLabel: {
    fontSize: 11,
    color: '#666',
    textAlign: 'center',
  },
  statusContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingTop: 8,
    borderTopWidth: 1,
    borderTopColor: '#f0f0f0',
  },
  statusText: {
    fontSize: 12,
    fontWeight: '500',
    marginLeft: 5,
  },
});

export default AircraftCard;