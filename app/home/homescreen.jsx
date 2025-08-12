// CarbonSkyIndexScreen.js (Your Home Screen)
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { useState } from 'react';
import {
  SafeAreaView,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import CustomDrawer from '../Drawer/CustomDrawer'; // Import the drawer component
import AircraftCard from './components/AircraftCard';
import CarbonCalculator from './components/CarbonCalculator';
import ComparisonCard from './components/ComparisonCard';
import FlightCard from './components/FlightCard';
import HowItWorksCard from './components/HowItWorksCard';

const CarbonSkyIndexScreen = () => {
  const gotoleaderboard= ()=>{
    const router = useRouter();
    router.push('./leaderboard/TopPollutersScreen')
  }
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState('');
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);

  const toggleDrawer = () => {
    setIsDrawerOpen(!isDrawerOpen);
  };

  const handleDrawerNavigation = (route, label) => {
    console.log(`Navigating to: ${label} (${route})`);
    // Add your navigation logic here
    // Example: router.push(`/${route.toLowerCase()}`);
  };

  const gotopro = () => {
    router.push('/pricing/pricingscreen');
  };
  const gotosearch = () => {
    router.push('./leaderboard/searchboard');
  };
  const aircraftData = [
    {
      id: '1',
      registration: 'N628TS',
      manufacturer: 'Bombardier',
      model: 'Global 7500',
      emissions: '143.8t',
      flights: '14',
      avgHours: '3.2t',
      status: 'Account required',
      statusColor: '#FF8C00',
    },
    {
      id: '2',
      registration: 'N721MM',
      manufacturer: 'Bombardier',
      model: 'Global 7500',
      emissions: '143.8t',
      flights: '14',
      avgHours: '3.2t',
      status: 'Account required',
      statusColor: '#FF8C00',
    },
    {
      id: '3',
      registration: 'G-GLAB',
      manufacturer: 'Dassault',
      model: 'Falcon 8X',
      emissions: '143.8t',
      flights: '14',
      avgHours: '3.2t',
      status: 'Account required',
      statusColor: '#FF8C00',
    },
  ];

  const shortestFlightData = {
    registration: 'N628TS',
    manufacturer: 'Bombardier',
    model: 'Global 7500',
    from: 'Los Angeles KVNY',
    to: 'Palm Springs KPSP',
    duration: '12 mins',
    distance: '42 miles',
    emissions: '1,240 gal',
    driveTime: '1hr 10min',
  };

  // Custom Header Component with Drawer Toggle
  const HeaderWithDrawer = () => (
    <View style={styles.header}>
      <TouchableOpacity
        style={styles.menuButton}
        onPress={toggleDrawer}
        activeOpacity={0.7}
      >
        <Ionicons name="menu" size={24} color="white" />
      </TouchableOpacity>
      <Text style={styles.headerTitle}>JetTracker</Text>
      <View style={styles.headerRight}>
        {/* Add any right side header items here */}
      </View>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#047b59" />
      
      {/* Custom Header */}
      <HeaderWithDrawer />
      
      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* Hero Section */}
        <View style={styles.heroSection}>
          <Text style={styles.heroTitle}>Track Private Jet Emissions and Trace Aircraft Ownership</Text>
          <Text style={styles.heroSubtitle}>
            Real-time private jet flight data, emissions transparency, and aircraft ownership tracking.
          </Text>
          
          {/* Search Bar */}
          <View style={styles.searchContainer}>
            <Ionicons name="search" size={20} color="#666" style={styles.searchIcon}  onPress={gotosearch}/>
            <TextInput
              style={styles.searchInput}
              placeholder="Search aircraft registration..."
              value={searchQuery}
              onChangeText={setSearchQuery}
              placeholderTextColor="#666"
            />
          </View>
        </View>

        {/* Aircraft List */}
        <View style={styles.section}>
          {aircraftData.map((aircraft) => (
            <AircraftCard key={aircraft.id} aircraft={aircraft} />
          ))}
        </View>

        {/* View Full Leaderboard Button */}
        <TouchableOpacity style={styles.leaderboardButton} onPress={gotoleaderboard}>
          <Text style={styles.leaderboardButtonText}>View Full Leaderboard</Text>
        </TouchableOpacity>

        {/* How Carbon Sky Index Works */}
        <HowItWorksCard />

        {/* Shortest Flight Today */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Shortest Flight Today</Text>
          <FlightCard flight={shortestFlightData} />
          <TouchableOpacity style={styles.viewFlightButton}>
            <Text style={styles.viewFlightButtonText}>View This Flight</Text>
          </TouchableOpacity>
        </View>

        {/* Jet vs Car Comparison */}
        <ComparisonCard />

        {/* Carbon Calculator */}
        <CarbonCalculator />

        {/* Upgrade to Pro */}
        <TouchableOpacity style={styles.upgradeButton} onPress={gotopro}>
          <Text style={styles.upgradeTitle}>Unlock 15+ Pro for Full Access</Text>
          <Text style={styles.upgradeSubtitle}>
            Get complete flight data, alerts, and export tools for comprehensive tracking.
          </Text>
          <TouchableOpacity style={styles.upgradeButtonInner} onPress={gotopro}>
            <Text style={styles.upgradeButtonText}>Upgrade to Pro</Text>
          </TouchableOpacity>
        </TouchableOpacity>
      </ScrollView>

      {/* Custom Drawer Component */}
      <CustomDrawer
        isOpen={isDrawerOpen}
        onToggle={toggleDrawer}
        onNavigate={handleDrawerNavigation}
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  // Header Styles
  header: {
    backgroundColor: '#047b59',
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
  },
  menuButton: {
    padding: 8,
    borderRadius: 6,
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: 'white',
    flex: 1,
    textAlign: 'center',
  },
  headerRight: {
    width: 40, // Balance the centered title
  },
  content: {
    flex: 1,
  },
  heroSection: {
    backgroundColor: '#047b59',
    padding: 20,
    paddingTop: 10,
  },
  heroTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: 'white',
    marginBottom: 10,
    lineHeight: 34,
  },
  heroSubtitle: {
    fontSize: 16,
    color: '#b0c4bc',
    marginBottom: 20,
    lineHeight: 22,
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'white',
    borderRadius: 25,
    paddingHorizontal: 15,
    paddingVertical: 12,
    marginBottom: 10,
  },
  searchIcon: {
    marginRight: 10,
  },
  searchInput: {
    flex: 1,
    fontSize: 16,
    color: '#333',
  },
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
  leaderboardButton: {
    backgroundColor: '#047b59',
    marginHorizontal: 20,
    paddingVertical: 15,
    borderRadius: 8,
    alignItems: 'center',
    marginBottom: 20,
  },
  leaderboardButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
  },
  viewFlightButton: {
    backgroundColor: '#047b59',
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 15,
  },
  viewFlightButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
  },
  upgradeButton: {
    backgroundColor: '#047b59',
    margin: 20,
    padding: 20,
    borderRadius: 12,
    marginBottom: 40,
  },
  upgradeTitle: {
    color: 'white',
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  upgradeSubtitle: {
    color: '#b0c4bc',
    fontSize: 14,
    marginBottom: 15,
    lineHeight: 20,
  },
  upgradeButtonInner: {
    backgroundColor: '#047b59',
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 8,
    alignItems: 'center',
  },
  upgradeButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
  },
});

export default CarbonSkyIndexScreen;