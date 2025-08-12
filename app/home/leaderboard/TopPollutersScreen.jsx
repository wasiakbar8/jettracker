// screens/TopPollutersScreen.js
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { useState } from 'react';
import {
  Alert,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';

const topPolluters = [
  {
    id: 1,
    tailNumber: 'N628TS',
    aircraft: 'Gulfstream G650',
    registry: 'United States',
    co2Emitted: '143.8t',
    flights: 14,
    perMile: '3.2t',
    owner: 'Account required',
    rating: '9/10'
  },
  {
    id: 2,
    tailNumber: 'N721MM',
    aircraft: 'Bombardier Global 7500',
    registry: 'United States',
    co2Emitted: '143.8t',
    flights: 14,
    perMile: '3.2t',
    owner: 'Account required',
    rating: '9/10'
  },
  {
    id: 3,
    tailNumber: 'G-GLAB',
    aircraft: 'Dassault Falcon 8X',
    registry: 'United Kingdom',
    co2Emitted: '143.8t',
    flights: 14,
    perMile: '3.2t',
    owner: 'Account required',
    rating: '9/10'
  },
  {
    id: 4,
    tailNumber: 'N888ZZ',
    aircraft: 'Gulfstream G550',
    registry: 'United States',
    co2Emitted: '143.8t',
    flights: 14,
    perMile: '3.2t',
    owner: 'Account required',
    rating: '9/10'
  },
  {
    id: 5,
    tailNumber: 'VP-CAZ',
    aircraft: 'Airbus ACJ320neo',
    registry: 'Cayman Islands',
    co2Emitted: '143.8t',
    flights: 14,
    perMile: '3.2t',
    owner: 'Account required',
    rating: '9/10'
  }
];

export default function TopPollutersScreen() {
  const router = useRouter();
  const gotopro =()=>{

    router.push('/pricing/pricingscreen')
  }
  const gotorecent=()=>{
    
    router.push('./recentjet');
  }
  const [selectedPeriod, setSelectedPeriod] = useState('Last 24 Hours');
  const [selectedSort, setSelectedSort] = useState('CO₂ Emissions');

  const periods = ['Last 24 Hours', 'Last 7 Days', 'Last 30 Days'];
  const sortOptions = ['CO₂ Emissions', 'Number of Flights', 'Emissions per Mile'];

  const handleMenuPress = () => {
    Alert.alert('Menu', 'Menu functionality would be implemented here');
  };

  const handleSignUp = () => {
    Alert.alert('Sign Up', 'Sign up functionality would be implemented here');
  };

  const handleViewJet = (tailNumber) => {
    Alert.alert('View Jet', `Viewing details for ${tailNumber}`);
  };

  const handleSort = () => {
    Alert.alert('Sort Options', 'Sort menu would be implemented here');
  };

  const handleFilter = () => {
    Alert.alert('Filter Options', 'Filter menu would be implemented here');
  };

  const handleUpgrade = () => {
    Alert.alert('Upgrade', 'Upgrade to Jet Shame Pro for $29/month');
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={handleMenuPress}>
          <Ionicons name="menu" size={24} color="black" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>
          Jet <Text style={styles.headerGreen}>Shame</Text>
        </Text>
        <TouchableOpacity style={styles.signUpButton} onPress={handleSignUp}>
          <Text style={styles.signUpText}>Sign Up</Text>
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.content}>
        <Text style={styles.title}>Top Private Jet Polluters</Text>
        <Text style={styles.subtitle}>
          Live rankings of jets and owners by carbon emissions
        </Text>
        <Text style={styles.lastUpdated}>
          Last updated May 7th 2025 at 10:25 AM UTC
        </Text>

        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.periodContainer}>
          {periods.map((period) => (
            <TouchableOpacity
              key={period}
              style={[
                styles.periodButton,
                selectedPeriod === period && styles.selectedPeriodButton
              ]}
              onPress={() => setSelectedPeriod(period)}
            >
              <Text style={[
                styles.periodText,
                selectedPeriod === period && styles.selectedPeriodText
              ]}>
                {period}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        <View style={styles.statsContainer}>
          <View style={styles.statItem}>
            <Text style={styles.statLabel}>Total Emissions</Text>
            <View style={styles.statValueContainer}>
              <Text style={styles.statValue}>1,427t</Text>
              <Text style={styles.statChange}>↗ 3%</Text>
            </View>
          </View>
          <View style={styles.statItem}>
            <Text style={styles.statLabel}>Total Flights</Text>
            <View style={styles.statValueContainer}>
              <Text style={styles.statValue}>284</Text>
              <Text style={styles.statChangePositive}>↗ 12%</Text>
            </View>
          </View>
          <View style={styles.statItem}>
            <Text style={styles.statLabel}>Avg Emissions/Flight</Text>
            <View style={styles.statValueContainer}>
              <Text style={styles.statValue}>5.02t</Text>
              <Text style={styles.statChangePositive}>↗ 8%</Text>
            </View>
          </View>
          <View style={styles.statItem}>
            <Text style={styles.statLabel}>Shortest Flight</Text>
            <Text style={styles.statValue}>12 minutes</Text>
          </View>
        </View>

        <View style={styles.controlsContainer}>
          <TouchableOpacity style={styles.sortButton} onPress={handleSort}>
            <Text style={styles.sortText}>Sort ▼</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.filterButton} onPress={handleFilter}>
            <Text style={styles.filterText}>Filter ▼</Text>
          </TouchableOpacity>
        </View>

        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.sortContainer}>
          {sortOptions.map((option) => (
            <TouchableOpacity
              key={option}
              style={[
                styles.sortOptionButton,
                selectedSort === option && styles.selectedSortButton
              ]}
              onPress={() => setSelectedSort(option)}
            >
              <Text style={[
                styles.sortOptionText,
                selectedSort === option && styles.selectedSortText
              ]}>
                {option}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        <View style={styles.listContainer}>
          {topPolluters.map((jet) => (
            <View key={jet.id} style={styles.jetCard}>
              <View style={styles.jetHeader}>
                <View style={[styles.rankContainer, { backgroundColor: jet.id === 1 ? '#f59e0b' : '#6b7280' }]}>
                  <Text style={styles.rank}>{jet.id}</Text>
                </View>
                <View style={styles.jetInfo}>
                  <Text style={styles.tailNumber}>{jet.tailNumber}</Text>
                  <Text style={styles.aircraft}>{jet.aircraft}</Text>
                  <Text style={styles.registry}>Registry: {jet.registry}</Text>
                </View>
                <TouchableOpacity 
                  style={styles.viewButton}
                  onPress={gotorecent}
                >
                  <Text style={styles.viewButtonText}>View</Text>
                </TouchableOpacity>
              </View>
              
              <View style={styles.jetStats}>
                <View style={styles.statColumn}>
                  <Text style={styles.statLabel}>CO₂ Emitted</Text>
                  <Text style={styles.emissionValue}>{jet.co2Emitted}</Text>
                </View>
                <View style={styles.statColumn}>
                  <Text style={styles.statLabel}>Flights</Text>
                  <Text style={styles.flightValue}>{jet.flights}</Text>
                </View>
                <View style={styles.statColumn}>
                  <Text style={styles.statLabel}>Per 100mi</Text>
                  <Text style={styles.perMileValue}>{jet.perMile}</Text>
                </View>
              </View>
              
              <Text style={styles.ownerText}>
                Likely Owner: <Text style={styles.ownerValue}>{jet.owner}</Text> 
                <Text style={styles.rating}>({jet.rating})</Text>
              </Text>
            </View>
          ))}
        </View>

        <View style={styles.upgradeContainer}>
          <View style={styles.upgradeCard}>
            <Ionicons name="lock-closed" size={24} color="white" style={styles.lockIcon} />
            <Text style={styles.upgradeTitle}>Unlock Full Leaderboard</Text>
            <Text style={styles.upgradeSubtitle}>
              See all 100+ private jets and their suspected owners
            </Text>
            <TouchableOpacity style={styles.upgradeButton} onPress={gotopro}>
              <Text style={styles.upgradeButtonText}>Get Jet Shame Pro → $29/mo</Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f9fa',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: 'white',
    borderBottomWidth: 1,
    borderBottomColor: '#e5e7eb',
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: 'black',
  },
  headerGreen: {
    color: '#10b981',
  },
  signUpButton: {
    backgroundColor: '#10b981',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 8,
  },
  signUpText: {
    color: 'white',
    fontWeight: '600',
  },
  content: {
    flex: 1,
    paddingHorizontal: 16,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginTop: 20,
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 14,
    color: '#6b7280',
    marginBottom: 8,
  },
  lastUpdated: {
    fontSize: 12,
    color: '#9ca3af',
    marginBottom: 20,
  },
  periodContainer: {
    marginBottom: 20,
  },
  periodButton: {
    backgroundColor: 'white',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    marginRight: 8,
    borderWidth: 1,
    borderColor: '#e5e7eb',
  },
  selectedPeriodButton: {
    backgroundColor: '#10b981',
  },
  periodText: {
    color: '#374151',
    fontWeight: '500',
  },
  selectedPeriodText: {
    color: 'white',
  },
  statsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginBottom: 20,
  },
  statItem: {
    width: '48%',
    backgroundColor: 'white',
    padding: 16,
    borderRadius: 8,
    marginBottom: 12,
  },
  statLabel: {
    fontSize: 12,
    color: '#6b7280',
    marginBottom: 4,
  },
  statValueContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  statValue: {
    fontSize: 18,
    fontWeight: 'bold',
    marginRight: 8,
  },
  statChange: {
    fontSize: 12,
    color: '#10b981',
  },
  statChangePositive: {
    fontSize: 12,
    color: '#10b981',
  },
  controlsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 16,
  },
  sortButton: {
    flex: 1,
    marginRight: 8,
  },
  filterButton: {
    flex: 1,
    marginLeft: 8,
  },
  sortText: {
    fontSize: 14,
    color: '#374151',
  },
  filterText: {
    fontSize: 14,
    color: '#374151',
  },
  sortContainer: {
    marginBottom: 20,
  },
  sortOptionButton: {
    backgroundColor: 'white',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    marginRight: 8,
    borderWidth: 1,
    borderColor: '#e5e7eb',
  },
  selectedSortButton: {
    backgroundColor: '#10b981',
  },
  sortOptionText: {
    color: '#374151',
    fontWeight: '500',
    fontSize: 12,
  },
  selectedSortText: {
    color: 'white',
  },
  listContainer: {
    marginBottom: 20,
  },
  jetCard: {
    backgroundColor: 'white',
    borderRadius: 8,
    padding: 16,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  jetHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  rankContainer: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#f59e0b',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  rank: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 16,
  },
  jetInfo: {
    flex: 1,
  },
  tailNumber: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 2,
  },
  aircraft: {
    fontSize: 12,
    color: '#6b7280',
    marginBottom: 2,
  },
  registry: {
    fontSize: 12,
    color: '#6b7280',
  },
  viewButton: {
    backgroundColor: '#10b981',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 6,
  },
  viewButtonText: {
    color: 'white',
    fontWeight: '600',
    fontSize: 12,
  },
  jetStats: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  statColumn: {
    flex: 1,
    alignItems: 'center',
  },
  emissionValue: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#ef4444',
  },
  flightValue: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#374151',
  },
  perMileValue: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#374151',
  },
  ownerText: {
    fontSize: 12,
    color: '#6b7280',
  },
  ownerValue: {
    color: '#374151',
  },
  rating: {
    color: '#f59e0b',
  },
  upgradeContainer: {
    marginTop: 20,
    marginBottom: 40,
  },
  upgradeCard: {
    backgroundColor: '#10b981',
    borderRadius: 12,
    padding: 24,
    alignItems: 'center',
  },
  lockIcon: {
    marginBottom: 12,
  },
  upgradeTitle: {
    color: 'white',
    fontSize: 18,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 8,
  },
  upgradeSubtitle: {
    color: 'white',
    fontSize: 14,
    textAlign: 'center',
    opacity: 0.9,
    marginBottom: 16,
  },
  upgradeButton: {
    backgroundColor: 'white',
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 8,
  },
  upgradeButtonText: {
    color: '#10b981',
    fontWeight: 'bold',
    fontSize: 14,
  },
});
