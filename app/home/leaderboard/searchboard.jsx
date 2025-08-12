import { Ionicons } from '@expo/vector-icons';
import { useState } from 'react';
import {
    Alert,
    SafeAreaView,
    ScrollView,
    StatusBar,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from 'react-native';

const JetShameScreen = () => {
  const [searchText, setSearchText] = useState('');
  const [sortBy, setSortBy] = useState('emissions');

  // Sample route data
  const [routes] = useState([
    {
      id: 1,
      from: 'New York',
      to: 'Miami',
      fromCode: 'JFK',
      toCode: 'MIA',
      distance: '1,089 miles',
      totalFlights: 243,
      avgCO2: 8.7,
      totalEmissions: '2,114t',
      cost: '$1.2M',
      chartData: [20, 30, 45, 60, 80, 90, 85, 70],
    },
    {
      id: 2,
      from: 'London',
      to: 'Paris',
      fromCode: 'LHR',
      toCode: 'CDG',
      distance: '214 miles',
      totalFlights: 189,
      avgCO2: 3.2,
      totalEmissions: '604.8t',
      cost: '$415K',
      chartData: [15, 25, 40, 55, 75, 85, 95, 80],
    },
    {
      id: 3,
      from: 'Los Angeles',
      to: 'Las Vegas',
      fromCode: 'LAX',
      toCode: 'LAS',
      distance: '236 miles',
      totalFlights: 156,
      avgCO2: 2.8,
      totalEmissions: '436.8t',
      cost: '$327K',
      chartData: [25, 35, 50, 65, 70, 85, 75, 60],
    },
  ]);

  const sortOptions = [
    { label: 'Sort by Emissions', value: 'emissions' },
    { label: 'Sort by Frequency', value: 'frequency' },
    { label: 'Sort by Wastefulness', value: 'wastefulness' },
  ];

  const handleSort = () => {
    Alert.alert(
      'Sort Routes',
      'Choose sorting method:',
      sortOptions.map(option => ({
        text: option.label,
        onPress: () => setSortBy(option.value),
      }))
    );
  };

  const handleSignUp = () => {
    Alert.alert('Sign Up', 'Sign up functionality would be implemented here');
  };

  const handleUpgrade = () => {
    Alert.alert('Upgrade to Pro', 'Upgrade functionality would be implemented here');
  };

  const renderChart = (data) => {
    const maxValue = Math.max(...data);
    return (
      <View style={styles.chartContainer}>
        {data.map((value, index) => (
          <View key={index} style={styles.chartBarContainer}>
            <View
              style={[
                styles.chartBar,
                {
                  height: (value / maxValue) * 30,
                  backgroundColor: value > maxValue * 0.7 ? '#3B82F6' : 
                                 value > maxValue * 0.4 ? '#60A5FA' : '#BFDBFE',
                },
              ]}
            />
          </View>
        ))}
      </View>
    );
  };

  const renderRouteCard = (route) => (
    <View key={route.id} style={styles.routeCard}>
      <View style={styles.routeHeader}>
        <View style={styles.routeTitle}>
          <Text style={styles.routeText}>
            {route.from} → {route.to}
          </Text>
          <TouchableOpacity>
            <Ionicons name="bookmark-outline" size={20} color="#9CA3AF" />
          </TouchableOpacity>
        </View>
        <Text style={styles.routeSubtext}>
          {route.fromCode} to {route.toCode} • {route.distance}
        </Text>
      </View>

      <View style={styles.routeStats}>
        <View style={styles.statRow}>
          <View style={styles.statItem}>
            <Text style={styles.statLabel}>Total Flights</Text>
            <Text style={styles.statValue}>{route.totalFlights}</Text>
          </View>
          <View style={styles.statItem}>
            <Text style={styles.statLabel}>Avg CO₂/Flight</Text>
            <Text style={styles.statValue}>{route.avgCO2}t</Text>
          </View>
        </View>

        <View style={styles.statRow}>
          <View style={styles.statItem}>
            <Text style={styles.statLabel}>Total Emissions</Text>
            <Text style={styles.statValue}>{route.totalEmissions}</Text>
          </View>
          <View style={styles.statItem}>
            <Text style={styles.statLabel}>Est. Cost</Text>
            <Text style={styles.statValue}>{route.cost}</Text>
          </View>
        </View>
      </View>

      {renderChart(route.chartData)}
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#FFFFFF" />
      
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity>
          <Ionicons name="menu" size={24} color="#000" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>
          Jet <Text style={styles.headerTitleGreen}>Shame</Text>
        </Text>
        <TouchableOpacity style={styles.signUpButton} onPress={handleSignUp}>
          <Text style={styles.signUpText}>Sign Up</Text>
        </TouchableOpacity>
      </View>

      {/* Main Content */}
      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* Title Section */}
        <View style={styles.titleSection}>
          <Text style={styles.title}>Search Private Jet Routes</Text>
          <Text style={styles.subtitle}>
            Explore the most frequently used private flight routes - ranked by emissions, frequency, or wastefulness.
          </Text>
        </View>

        {/* Search Bar */}
        <View style={styles.searchContainer}>
          <Ionicons name="search" size={20} color="#9CA3AF" style={styles.searchIcon} />
          <TextInput
            style={styles.searchInput}
            placeholder="Search by city or airport"
            placeholderTextColor="#9CA3AF"
            value={searchText}
            onChangeText={setSearchText}
          />
        </View>

        {/* Sort and Results Count */}
        <View style={styles.controlsRow}>
          <TouchableOpacity style={styles.sortButton} onPress={handleSort}>
            <Text style={styles.sortText}>Sort</Text>
            <Ionicons name="chevron-down" size={16} color="#000" />
          </TouchableOpacity>
          <Text style={styles.resultsCount}>72 routes found</Text>
        </View>

        {/* Info Banner */}
        <View style={styles.infoBanner}>
          <Text style={styles.infoBannerText}>
            The shortest high-emission route is <Text style={styles.boldText}>LAX to SAN</Text> with 14.2t CO₂ for just 109 miles.
          </Text>
        </View>

        {/* Route Cards */}
        <View style={styles.routesContainer}>
          {routes.map(renderRouteCard)}
        </View>

        {/* Load More Button */}
        <TouchableOpacity style={styles.loadMoreButton}>
          <Text style={styles.loadMoreText}>Load more routes</Text>
        </TouchableOpacity>
      </ScrollView>

      {/* Bottom Upgrade Banner */}
      <View style={styles.upgradeContainer}>
        <View style={styles.upgradeContent}>
          <Text style={styles.upgradeText}>
            Want full unlimited searches and alerts?
          </Text>
          <TouchableOpacity style={styles.upgradeButton} onPress={handleUpgrade}>
            <Text style={styles.upgradeButtonText}>Upgrade to Pro</Text>
            <Ionicons name="arrow-forward" size={16} color="#10B981" />
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F9FAFB',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: '#FFFFFF',
    borderBottomWidth: 1,
    borderBottomColor: '#E5E7EB',
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#000',
  },
  headerTitleGreen: {
    color: '#10B981',
  },
  signUpButton: {
    backgroundColor: '#10B981',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 6,
  },
  signUpText: {
    color: '#FFFFFF',
    fontWeight: '600',
    fontSize: 14,
  },
  content: {
    flex: 1,
    paddingHorizontal: 16,
  },
  titleSection: {
    paddingVertical: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#111827',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: '#6B7280',
    lineHeight: 24,
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#E5E7EB',
    paddingHorizontal: 12,
    marginBottom: 16,
  },
  searchIcon: {
    marginRight: 8,
  },
  searchInput: {
    flex: 1,
    paddingVertical: 12,
    fontSize: 16,
    color: '#111827',
  },
  controlsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  sortButton: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  sortText: {
    fontSize: 16,
    color: '#111827',
    marginRight: 4,
  },
  resultsCount: {
    fontSize: 16,
    color: '#6B7280',
  },
  infoBanner: {
    backgroundColor: '#FEF3CD',
    padding: 12,
    borderRadius: 8,
    marginBottom: 20,
  },
  infoBannerText: {
    fontSize: 14,
    color: '#92400E',
    lineHeight: 20,
  },
  boldText: {
    fontWeight: 'bold',
  },
  routesContainer: {
    marginBottom: 20,
  },
  routeCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 8,
    padding: 16,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  routeHeader: {
    marginBottom: 16,
  },
  routeTitle: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 4,
  },
  routeText: {
    fontSize: 18,
    fontWeight: '600',
    color: '#111827',
  },
  routeSubtext: {
    fontSize: 14,
    color: '#6B7280',
  },
  routeStats: {
    marginBottom: 16,
  },
  statRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  statItem: {
    flex: 1,
  },
  statLabel: {
    fontSize: 12,
    color: '#6B7280',
    marginBottom: 2,
  },
  statValue: {
    fontSize: 16,
    fontWeight: '600',
    color: '#111827',
  },
  chartContainer: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    height: 40,
    paddingHorizontal: 4,
  },
  chartBarContainer: {
    flex: 1,
    alignItems: 'center',
    marginHorizontal: 1,
  },
  chartBar: {
    width: '80%',
    borderRadius: 2,
    minHeight: 4,
  },
  loadMoreButton: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E5E7EB',
    borderRadius: 8,
    paddingVertical: 12,
    alignItems: 'center',
    marginBottom: 20,
  },
  loadMoreText: {
    fontSize: 16,
    color: '#374151',
    fontWeight: '500',
  },
  upgradeContainer: {
    backgroundColor: '#10B981',
    paddingHorizontal: 16,
    paddingVertical: 16,
  },
  upgradeContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  upgradeText: {
    flex: 1,
    fontSize: 16,
    color: '#FFFFFF',
    fontWeight: '500',
    marginRight: 12,
  },
  upgradeButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
  },
  upgradeButtonText: {
    fontSize: 14,
    color: '#10B981',
    fontWeight: '600',
    marginRight: 4,
  },
});

export default JetShameScreen;