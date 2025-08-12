import { useRouter } from 'expo-router';
import { useState } from 'react';
import {
    SafeAreaView,
    ScrollView,
    StatusBar,
    StyleSheet,
    Text,
    TouchableOpacity,
    View
} from 'react-native';

const JetShameScreen = () => {
    const router =useRouter();
    const gotopro = ()=>{
        router.push('/pricing/pricingscreen')
    }
  const [selectedTab, setSelectedTab] = useState('Last 24 Hours');
  const [selectedFilter, setSelectedFilter] = useState('Most Recent');

  const flightData = [
    {
      id: 'N888ZZ',
      aircraft: 'Gulfstream G550',
      registry: 'United States',
      from: { code: 'LAX', city: 'Los Angeles' },
      to: { code: 'JFK', city: 'New York' },
      duration: '5h 45m',
      date: '25th May 2025',
      distance: '2,475 miles',
      emissions: '12t',
      owner: 'Pro required (9/10)'
    },
    {
      id: 'N888ZZ',
      aircraft: 'Gulfstream G550',
      registry: 'United States',
      from: { code: 'LAX', city: 'Los Angeles' },
      to: { code: 'JFK', city: 'New York' },
      duration: '5h 45m',
      date: '25th May 2025',
      distance: '2,475 miles',
      emissions: '12t',
      owner: 'Pro required (9/10)'
    },
    {
      id: 'N888ZZ',
      aircraft: 'Gulfstream G550',
      registry: 'United States',
      from: { code: 'LAX', city: 'Los Angeles' },
      to: { code: 'JFK', city: 'New York' },
      duration: '5h 45m',
      date: '25th May 2025',
      distance: '2,475 miles',
      emissions: '12t',
      owner: 'Pro required (9/10)'
    }
  ];

  const FlightCard = ({ flight }) => (
    <View style={styles.flightCard}>
      <View style={styles.flightHeader}>
        <View>
          <Text style={styles.flightId}>{flight.id}</Text>
          <Text style={styles.aircraftType}>{flight.aircraft}</Text>
          <Text style={styles.registry}>Registry: {flight.registry}</Text>
        </View>
        <View style={styles.emissionsContainer}>
          <Text style={styles.emissionsLabel}>CO₂ Emitted</Text>
          <Text style={styles.emissionsValue}>{flight.emissions}</Text>
        </View>
      </View>
      
      <View style={styles.routeContainer}>
        <View style={styles.routePoint}>
          <Text style={styles.routeLabel}>From</Text>
          <Text style={styles.airportCode}>{flight.from.code}</Text>
          <Text style={styles.cityName}>{flight.from.city}</Text>
        </View>
        
        <View style={styles.routeLine}>
          <View style={styles.line} />
          <Text style={styles.airplane}>✈️</Text>
          <View style={styles.line} />
        </View>
        
        <View style={styles.routePoint}>
          <Text style={styles.routeLabel}>To</Text>
          <Text style={styles.airportCode}>{flight.to.code}</Text>
          <Text style={styles.cityName}>{flight.to.city}</Text>
        </View>
      </View>
      
      <View style={styles.flightDetails}>
        <View style={styles.detailItem}>
          <Text style={styles.duration}>⏱ {flight.duration}</Text>
          <Text style={styles.date}>{flight.date}</Text>
          <Text style={styles.distance}>🛤 {flight.distance}</Text>
        </View>
      </View>
      
      <Text style={styles.ownerInfo}>Likely Owner: {flight.owner}</Text>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#ffffff" />
      
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.hamburger}>☰</Text>
        <Text style={styles.title}>Jet <Text style={styles.titleGreen}>Shame</Text></Text>
        <TouchableOpacity style={styles.signUpButton}>
          <Text style={styles.signUpText}>Sign Up</Text>
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.content}>
        {/* Page Title */}
        <Text style={styles.pageTitle}>Recent Private Jet Flights</Text>
        <Text style={styles.subtitle}>
          Most recent private jet flights to have taken place from our tracked list of aircraft
        </Text>
        <Text style={styles.lastUpdated}>⏰ Last updated May 7th 2025 at 10:25 AM UTC</Text>

        {/* Tab Navigation */}
        <View style={styles.tabContainer}>
          {['Last 24 Hours', 'Last 7 Days', 'Last 30 Days'].map((tab) => (
            <TouchableOpacity
              key={tab}
              style={[styles.tab, selectedTab === tab && styles.activeTab]}
              onPress={() => setSelectedTab(tab)}
            >
              <Text style={[styles.tabText, selectedTab === tab && styles.activeTabText]}>
                {tab}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Stats */}
        <View style={styles.statsContainer}>
          <View style={styles.statColumn}>
            <View style={styles.statItem}>
              <Text style={styles.statLabel}>Total Emissions</Text>
              <Text style={styles.statValue}>
                1,427t <Text style={styles.statChange}>⬇ 3%</Text>
              </Text>
            </View>
            <View style={styles.statItem}>
              <Text style={styles.statLabel}>Avg Emissions/Flight</Text>
              <Text style={styles.statValue}>
                5.02t <Text style={styles.statChangeGreen}>⬆ 8%</Text>
              </Text>
            </View>
          </View>
          
          <View style={styles.statColumn}>
            <View style={styles.statItem}>
              <Text style={styles.statLabel}>Total Flights</Text>
              <Text style={styles.statValue}>
                284 <Text style={styles.statChangeGreen}>⬆ 12%</Text>
              </Text>
            </View>
            <View style={styles.statItem}>
              <Text style={styles.statLabel}>Shortest Flight</Text>
              <Text style={styles.statValue}>12 minutes</Text>
            </View>
          </View>
        </View>

        {/* Flight List Header */}
        <View style={styles.flightListHeader}>
          <Text style={styles.flightCount}>157 flights</Text>
          <TouchableOpacity style={styles.filterButton}>
            <Text style={styles.filterText}>Filter ▼</Text>
          </TouchableOpacity>
        </View>

        {/* Filter Tabs */}
        <View style={styles.filterContainer}>
          {['Most Recent', 'Flight Duration', 'CO₂ Emissions'].map((filter) => (
            <TouchableOpacity
              key={filter}
              style={[styles.filterTab, selectedFilter === filter && styles.activeFilterTab]}
              onPress={() => setSelectedFilter(filter)}
            >
              <Text style={[styles.filterTabText, selectedFilter === filter && styles.activeFilterTabText]}>
                {filter}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Flight List */}
        {flightData.map((flight, index) => (
          <FlightCard key={index} flight={flight} />
        ))}

        {/* Pro Upgrade Banner */}
        <View style={styles.proContainer}>
          <Text style={styles.proIcon}>🔒</Text>
          <Text style={styles.proTitle}>Unlock All Flights</Text>
          <Text style={styles.proSubtitle}>Unlock full 30 days of flight history</Text>
          <TouchableOpacity style={styles.proButton }onPress={gotopro}>
            <Text style={styles.proButtonText}>Get Jet Shame Pro</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: '#ffffff',
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
  },
  hamburger: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
  },
  titleGreen: {
    color: '#10b981',
  },
  signUpButton: {
    backgroundColor: '#10b981',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 6,
  },
  signUpText: {
    color: '#ffffff',
    fontWeight: '600',
  },
  content: {
    flex: 1,
    paddingHorizontal: 16,
  },
  pageTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
    marginTop: 16,
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 14,
    color: '#666',
    lineHeight: 20,
    marginBottom: 8,
  },
  lastUpdated: {
    fontSize: 12,
    color: '#999',
    marginBottom: 20,
  },
  tabContainer: {
    flexDirection: 'row',
    marginBottom: 24,
  },
  tab: {
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 20,
    marginRight: 8,
    backgroundColor: '#e5e5e5',
  },
  activeTab: {
    backgroundColor: '#10b981',
  },
  tabText: {
    fontSize: 14,
    color: '#666',
    fontWeight: '500',
  },
  activeTabText: {
    color: '#ffffff',
  },
  statsContainer: {
    flexDirection: 'row',
    backgroundColor: '#ffffff',
    borderRadius: 12,
    padding: 16,
    marginBottom: 24,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  statColumn: {
    flex: 1,
  },
  statItem: {
    marginBottom: 16,
  },
  statLabel: {
    fontSize: 12,
    color: '#999',
    marginBottom: 4,
  },
  statValue: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
  },
  statChange: {
    fontSize: 12,
    color: '#ef4444',
  },
  statChangeGreen: {
    fontSize: 12,
    color: '#10b981',
  },
  flightListHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  flightCount: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
  },
  filterButton: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  filterText: {
    fontSize: 14,
    color: '#666',
  },
  filterContainer: {
    flexDirection: 'row',
    marginBottom: 16,
  },
  filterTab: {
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 6,
    marginRight: 8,
    backgroundColor: '#e5e5e5',
  },
  activeFilterTab: {
    backgroundColor: '#10b981',
  },
  filterTabText: {
    fontSize: 12,
    color: '#666',
  },
  activeFilterTabText: {
    color: '#ffffff',
  },
  flightCard: {
    backgroundColor: '#ffffff',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  flightHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 16,
  },
  flightId: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
  },
  aircraftType: {
    fontSize: 12,
    color: '#666',
    marginTop: 2,
  },
  registry: {
    fontSize: 12,
    color: '#666',
    marginTop: 2,
  },
  emissionsContainer: {
    alignItems: 'flex-end',
  },
  emissionsLabel: {
    fontSize: 11,
    color: '#666',
  },
  emissionsValue: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#ef4444',
  },
  routeContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  routePoint: {
    flex: 1,
  },
  routeLabel: {
    fontSize: 11,
    color: '#999',
    marginBottom: 4,
  },
  airportCode: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
  },
  cityName: {
    fontSize: 12,
    color: '#666',
  },
  routeLine: {
    flex: 2,
    flexDirection: 'row',
    alignItems: 'center',
    marginHorizontal: 16,
  },
  line: {
    flex: 1,
    height: 2,
    backgroundColor: '#ddd',
  },
  airplane: {
    fontSize: 16,
    marginHorizontal: 8,
  },
  flightDetails: {
    marginBottom: 12,
  },
  detailItem: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  duration: {
    fontSize: 12,
    color: '#666',
    marginRight: 16,
  },
  date: {
    fontSize: 12,
    color: '#666',
    marginRight: 16,
  },
  distance: {
    fontSize: 12,
    color: '#666',
  },
  ownerInfo: {
    fontSize: 12,
    color: '#666',
  },
  proContainer: {
    backgroundColor: '#10b981',
    borderRadius: 12,
    padding: 24,
    alignItems: 'center',
    marginVertical: 24,
  },
  proIcon: {
    fontSize: 32,
    marginBottom: 12,
  },
  proTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#ffffff',
    marginBottom: 8,
  },
  proSubtitle: {
    fontSize: 14,
    color: '#ffffff',
    opacity: 0.9,
    marginBottom: 16,
    textAlign: 'center',
  },
  proButton: {
    backgroundColor: '#ffffff',
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 8,
  },
  proButtonText: {
    color: '#10b981',
    fontWeight: 'bold',
    fontSize: 14,
  },
});

export default JetShameScreen;