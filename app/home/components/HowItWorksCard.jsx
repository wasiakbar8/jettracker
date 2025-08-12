import { Ionicons } from '@expo/vector-icons';
import {
  Dimensions,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';

const { width } = Dimensions.get('window');

const HowItWorksCard = () => {
  const workSteps = [
    {
      id: '1',
      icon: 'document-text',
      title: 'FAA Registry',
      description: 'We track official aircraft registrations to identify private jets.',
      details: 'We trace through shell companies, state records, and public data - so you don\'t have to.',
      iconColor: '#4F7CFF',
      backgroundColor: '#F0F4FF',
    },
    {
      id: '2',
      icon: 'link',
      title: 'LLC',
      description: 'We connect multiple data sources to uncover true ownership.',
      details: 'Advanced algorithms process ownership data to reveal beneficial ownership patterns.',
      iconColor: '#4F7CFF',
      backgroundColor: '#F0F4FF',
    },
    {
      id: '3',
      icon: 'analytics',
      title: 'Data Analysis',
      description: 'We analyze flight patterns and emissions data for transparency.',
      details: 'Comprehensive tracking of usage patterns and environmental impact calculations.',
      iconColor: '#4F7CFF',
      backgroundColor: '#F0F4FF',
    },
  ];

  return (
    <View style={styles.container}>
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>How Carbon Sky Index Works</Text>
        
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.scrollContainer}
          decelerationRate="fast"
          snapToInterval={width * 0.85 + 16}
          snapToAlignment="start"
        >
          {workSteps.map((step, index) => (
            <View key={step.id} style={[styles.card, { marginRight: index === workSteps.length - 1 ? 20 : 16 }]}>
              <View style={styles.cardContent}>
                <View style={styles.iconRow}>
                  <View style={[styles.iconContainer, { backgroundColor: step.backgroundColor }]}>
                    <Ionicons name={step.icon} size={24} color={step.iconColor} />
                  </View>
                  <Text style={styles.cardTitle}>{step.title}</Text>
                </View>
                
                <Text style={styles.cardDescription}>{step.description}</Text>
                
                <Text style={styles.cardDetails}>{step.details}</Text>
              </View>
            </View>
          ))}
        </ScrollView>
        
        {/* Pagination Dots */}
        <View style={styles.pagination}>
          {workSteps.map((_, index) => (
            <View
              key={index}
              style={[
                styles.dot,
                index === 0 && styles.activeDot // First dot active by default
              ]}
            />
          ))}
        </View>
        
        <TouchableOpacity style={styles.learnButton}>
          <Text style={styles.learnButtonText}>Learn How We Track Ownership</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8F9FA',
    marginBottom:72,
  },
  section: {
    paddingHorizontal: 20,
    paddingVertical: 24,
  },
  sectionTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#1A1A1A',
    marginBottom: 24,
    textAlign: 'left',
  },
  scrollContainer: {
    paddingLeft: 20,
  },
  cardsContainer: {
    marginBottom: 32,
  },
  card: {
    width: width * 0.85,
    backgroundColor: 'white',
    borderRadius: 16,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  cardContent: {
    padding: 20,
  },
  iconRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  iconContainer: {
    width: 48,
    height: 48,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1A1A1A',
    flex: 1,
  },
  cardDescription: {
    fontSize: 16,
    color: '#4A4A4A',
    lineHeight: 24,
    marginBottom: 12,
  },
  cardDetails: {
    fontSize: 14,
    color: '#6B6B6B',
    lineHeight: 20,
  },
  learnButton: {
    backgroundColor: '#4F7CFF',
    paddingVertical: 16,
    paddingHorizontal: 24,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 16,
  },
  learnButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: 'white',
  },
  pagination: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 20,
    marginBottom: 16,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#DDD',
    marginHorizontal: 4,
  },
  activeDot: {
    backgroundColor: '#4F7CFF',
    width: 20,
  },
});

export default HowItWorksCard;