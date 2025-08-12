import { Ionicons } from '@expo/vector-icons';
import {
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  View
} from 'react-native';

const PrivacyPolicyScreen = () => {
  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
       
        <View style={styles.headerTitle}>
          <Ionicons name="airplane" size={20} color="#047b59" />
          <Text style={styles.headerText}>JetTracker</Text>
        </View>
        <View style={styles.headerSpacer} />
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.titleSection}>
          <Text style={styles.title}>Privacy Policy</Text>
          <Text style={styles.lastUpdated}>Last updated: May 27, 2023</Text>
        </View>

        {/* What We Collect */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <View style={styles.iconContainer}>
              <Ionicons name="shield-checkmark" size={20} color="#4CAF50" />
            </View>
            <Text style={styles.sectionTitle}>What We Collect</Text>
          </View>
          <Text style={styles.sectionDescription}>
            We collect the following information to provide and improve our jet tracking services:
          </Text>
          <View style={styles.bulletPoints}>
            <Text style={styles.bulletPoint}>• Email address: For account creation and notifications</Text>
            <Text style={styles.bulletPoint}>• Usage behavior: How you interact with our platform</Text>
            <Text style={styles.bulletPoint}>• IP address: For Pro users tracking specific aircraft</Text>
            <Text style={styles.bulletPoint}>• Watchlists: For Pro users tracking specific aircraft</Text>
          </View>
        </View>

        {/* How We Use Data */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <View style={styles.iconContainer}>
              <Ionicons name="settings" size={20} color="#FF9800" />
            </View>
            <Text style={styles.sectionTitle}>How We Use Data</Text>
          </View>
          <Text style={styles.sectionDescription}>
            Your data helps us provide valuable tracking services. We use it exclusively for:
          </Text>
          <View style={styles.bulletPoints}>
            <Text style={styles.bulletPoint}>• Improving our product functionality and user experience</Text>
            <Text style={styles.bulletPoint}>• Sending alerts about tracked aircraft (when you opt-in)</Text>
            <Text style={styles.bulletPoint}>• Creating data exports for your personal use</Text>
            <Text style={styles.bulletPoint}>• Understanding platform usage patterns to enhance features</Text>
          </View>
        </View>

        {/* Data Sharing */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <View style={styles.iconContainer}>
              <Ionicons name="people" size={20} color="#047b59" />
            </View>
            <Text style={styles.sectionTitle}>Data Sharing</Text>
          </View>
          <View style={styles.highlightBox}>
            <Text style={styles.highlightText}>"We don't sell your data. Ever."</Text>
          </View>
          <Text style={styles.sectionDescription}>
            Your privacy is fundamental to our mission of transparency in aviation tracking.
          </Text>
          <Text style={styles.sectionDescription}>
            We only share anonymized, aggregated data for research purposes related to environmental studies and climate initiatives with explicit consent.
          </Text>
        </View>

        {/* Data Storage & Security */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <View style={styles.iconContainer}>
              <Ionicons name="lock-closed" size={20} color="#9C27B0" />
            </View>
            <Text style={styles.sectionTitle}>Data Storage & Security</Text>
          </View>
          <Text style={styles.sectionDescription}>
            We take the security of your data seriously:
          </Text>
          <View style={styles.bulletPoints}>
            <Text style={styles.bulletPoint}>• All data is encrypted both in transit and at rest using industry-standard protocols</Text>
            <Text style={styles.bulletPoint}>• We use AWS and Google Cloud Platform for secure, reliable data storage</Text>
            <Text style={styles.bulletPoint}>• Access to user data is strictly limited to essential personnel</Text>
            <Text style={styles.bulletPoint}>• Regular security audits and vulnerability testing protect against threats</Text>
          </View>
        </View>

        {/* Cookies & Analytics */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <View style={styles.iconContainer}>
              <Ionicons name="analytics" size={20} color="#FF5722" />
            </View>
            <Text style={styles.sectionTitle}>Cookies & Analytics</Text>
          </View>
          <Text style={styles.sectionDescription}>
            We use cookies and analytics tools to improve site experience:
          </Text>
          <View style={styles.bulletPoints}>
            <Text style={styles.bulletPoint}>• Essential cookies help our site function properly</Text>
            <Text style={styles.bulletPoint}>• Analytics cookies help us understand how users interact with our platform</Text>
            <Text style={styles.bulletPoint}>• We use Google Analytics with IP anonymization enabled</Text>
            <Text style={styles.bulletPoint}>• Opt-out options</Text>
            <Text style={styles.bulletPoint}>You can manage cookie preferences through your browser settings or our preference center accessible via the footer of our website.</Text>
          </View>
        </View>

        {/* Your Rights */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <View style={styles.iconContainer}>
              <Ionicons name="person" size={20} color="#607D8B" />
            </View>
            <Text style={styles.sectionTitle}>Your Rights</Text>
          </View>
          <Text style={styles.sectionDescription}>
            You maintain control over your personal data:
          </Text>
          
          <View style={styles.rightItem}>
            <Text style={styles.rightTitle}>Right to Access</Text>
            <Text style={styles.rightDescription}>Request a copy of all data we hold about you at any time.</Text>
          </View>
          
          <View style={styles.rightItem}>
            <Text style={styles.rightTitle}>Right to Delete</Text>
            <Text style={styles.rightDescription}>Request deletion of your personal information from our systems.</Text>
          </View>
          
          <View style={styles.rightItem}>
            <Text style={styles.rightTitle}>Right to Correct</Text>
            <Text style={styles.rightDescription}>Update or correct any inaccurate information in your profile.</Text>
          </View>
          
          <View style={styles.rightItem}>
            <Text style={styles.rightTitle}>Right to Object</Text>
            <Text style={styles.rightDescription}>Object to processing of your data for direct marketing purposes.</Text>
          </View>

          <Text style={styles.contactText}>
            To exercise any of these rights, please contact our privacy team at privacy@jettracker.example.com
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#E0E0E0',
  },
  backButton: {
    padding: 8,
  },
  headerTitle: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerText: {
    fontSize: 18,
    fontWeight: '600',
    color: '#000',
    marginLeft: 8,
  },
  headerSpacer: {
    width: 40,
  },
  content: {
    flex: 1,
    paddingHorizontal: 20,
  },
  titleSection: {
    paddingVertical: 24,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#000',
    marginBottom: 8,
  },
  lastUpdated: {
    fontSize: 14,
    color: '#666',
  },
  section: {
    marginBottom: 32,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  iconContainer: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#F5F5F5',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#000',
  },
  sectionDescription: {
    fontSize: 14,
    color: '#666',
    lineHeight: 20,
    marginBottom: 12,
  },
  bulletPoints: {
    marginLeft: 8,
  },
  bulletPoint: {
    fontSize: 14,
    color: '#666',
    lineHeight: 20,
    marginBottom: 8,
  },
  highlightBox: {
    backgroundColor: '#E3F2FD',
    padding: 16,
    borderRadius: 8,
    marginBottom: 12,
    borderLeftWidth: 4,
    borderLeftColor: '#2196F3',
  },
  highlightText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1976D2',
    textAlign: 'center',
  },
  rightItem: {
    marginBottom: 16,
  },
  rightTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#047b59',
    marginBottom: 4,
  },
  rightDescription: {
    fontSize: 14,
    color: '#666',
    lineHeight: 20,
  },
  contactText: {
    fontSize: 14,
    color: '#666',
    lineHeight: 20,
    marginTop: 16,
    fontStyle: 'italic',
  },
});

export default PrivacyPolicyScreen;