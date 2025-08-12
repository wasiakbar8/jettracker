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

const LegalInformationScreen = () => {
  const [selectedTab, setSelectedTab] = useState('Disclaimers');

  const handleContactLegalTeam = () => {
    Alert.alert('Contact Legal Team', 'This would open contact options for the legal team.');
  };

  const TabButton = ({ title, isSelected, onPress }) => (
    <TouchableOpacity
      style={[styles.tabButton, isSelected && styles.selectedTabButton]}
      onPress={onPress}
    >
      <Text style={[styles.tabButtonText, isSelected && styles.selectedTabButtonText]}>
        {title}
      </Text>
    </TouchableOpacity>
  );

  const DisclaimerItem = ({ icon, title, description, iconColor }) => (
    <View style={styles.disclaimerItem}>
      <View style={[styles.iconContainer, { backgroundColor: iconColor }]}>
        <Text style={styles.iconText}>{icon}</Text>
      </View>
      <View style={styles.disclaimerContent}>
        <Text style={styles.disclaimerTitle}>{title}</Text>
        <Text style={styles.disclaimerDescription}>{description}</Text>
      </View>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.title}>Legal Information</Text>
          <Text style={styles.subtitle}>Important legal disclaimers and user responsibilities</Text>
          <Text style={styles.lastUpdated}>⏰ Last updated May 28th 2025</Text>
        </View>

        {/* Tab Navigation */}
        <View style={styles.tabContainer}>
          <TabButton
            title="Disclaimers"
            isSelected={selectedTab === 'Disclaimers'}
            onPress={() => setSelectedTab('Disclaimers')}
          />
          <TabButton
            title="Terms"
            isSelected={selectedTab === 'Terms'}
            onPress={() => setSelectedTab('Terms')}
          />
          <TabButton
            title="Privacy"
            isSelected={selectedTab === 'Privacy'}
            onPress={() => setSelectedTab('Privacy')}
          />
        </View>

        {/* Content */}
        {selectedTab === 'Disclaimers' && (
          <View style={styles.content}>
            <DisclaimerItem
              icon="ℹ️"
              title="General Disclaimer"
              description="This data is based on publicly available sources and algorithmic inference."
              iconColor="#E3F2FD"
            />

            <DisclaimerItem
              icon="⚠️"
              title="Accuracy Disclaimer"
              description="We strive for accuracy but do not guarantee ownership or emissions precision."
              iconColor="#FFF3E0"
            />

            <DisclaimerItem
              icon="🏢"
              title="Not Affiliated Statement"
              description="Jet Shame Tracker is not affiliated with any government, airline, or private entity."
              iconColor="#F3E5F5"
            />

            <DisclaimerItem
              icon="👥"
              title="User Responsibility"
              description="Use of this site constitutes agreement to not harass, dox, or misuse the data."
              iconColor="#FFEBEE"
            />
          </View>
        )}

        {selectedTab === 'Terms' && (
          <View style={styles.content}>
            <View style={styles.placeholderContent}>
              <Text style={styles.placeholderText}>Terms of Service content would go here...</Text>
            </View>
          </View>
        )}

        {selectedTab === 'Privacy' && (
          <View style={styles.content}>
            <View style={styles.placeholderContent}>
              <Text style={styles.placeholderText}>Privacy Policy content would go here...</Text>
            </View>
          </View>
        )}

        {/* Agreement Text */}
        <View style={styles.agreementContainer}>
          <Text style={styles.agreementText}>
            By continuing to use Jet Shame Tracker, you acknowledge that you have read and understood these disclaimers and agree to our terms of use.
          </Text>
        </View>

        {/* Contact Section */}
        <View style={styles.contactSection}>
          <Text style={styles.contactTitle}>Questions About Our Legal Information?</Text>
          <Text style={styles.contactDescription}>
            If you have any questions about these legal disclaimers or how we handle your data, please contact our legal team.
          </Text>
          <TouchableOpacity style={styles.contactButton} onPress={handleContactLegalTeam}>
            <Text style={styles.contactButtonText}>Contact Legal Team</Text>
          </TouchableOpacity>
        </View>

        {/* Footer */}
        <View style={styles.footer}>
          <Text style={styles.footerText}>© 2025 Jet Shame Tracker. All rights reserved.</Text>
          <View style={styles.footerLinks}>
            <TouchableOpacity>
              <Text style={styles.footerLink}>Terms</Text>
            </TouchableOpacity>
            <TouchableOpacity>
              <Text style={styles.footerLink}>Privacy</Text>
            </TouchableOpacity>
            <TouchableOpacity>
              <Text style={styles.footerLink}>Help Center</Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F5F5',
  },
  scrollView: {
    flex: 1,
  },
  header: {
    paddingHorizontal: 20,
    paddingVertical: 24,
    backgroundColor: '#FFFFFF',
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#1A1A1A',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: '#666666',
    marginBottom: 12,
  },
  lastUpdated: {
    fontSize: 14,
    color: '#888888',
  },
  tabContainer: {
    flexDirection: 'row',
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 20,
    paddingBottom: 16,
  },
  tabButton: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    marginRight: 12,
    backgroundColor: '#F0F0F0',
  },
  selectedTabButton: {
    backgroundColor: '#047b59',
  },
  tabButtonText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#666666',
  },
  selectedTabButtonText: {
    color: '#FFFFFF',
  },
  content: {
    paddingHorizontal: 20,
    paddingTop: 20,
  },
  disclaimerItem: {
    flexDirection: 'row',
    backgroundColor: '#FFFFFF',
    padding: 16,
    borderRadius: 12,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 1,
  },
  iconContainer: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 16,
  },
  iconText: {
    fontSize: 18,
  },
  disclaimerContent: {
    flex: 1,
  },
  disclaimerTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1A1A1A',
    marginBottom: 8,
  },
  disclaimerDescription: {
    fontSize: 14,
    color: '#666666',
    lineHeight: 20,
  },
  placeholderContent: {
    backgroundColor: '#FFFFFF',
    padding: 20,
    borderRadius: 12,
    alignItems: 'center',
  },
  placeholderText: {
    fontSize: 16,
    color: '#888888',
    textAlign: 'center',
  },
  agreementContainer: {
    backgroundColor: '#E8F4FD',
    margin: 20,
    padding: 16,
    borderRadius: 12,
  },
  agreementText: {
    fontSize: 14,
    color: '#666666',
    lineHeight: 20,
    textAlign: 'center',
  },
  contactSection: {
    backgroundColor: '#047b59',
    margin: 20,
    padding: 20,
    borderRadius: 12,
  },
  contactTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginBottom: 8,
  },
  contactDescription: {
    fontSize: 14,
    color: '#FFFFFF',
    lineHeight: 20,
    marginBottom: 16,
  },
  contactButton: {
    backgroundColor: '#FFFFFF',
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 8,
    alignItems: 'center',
  },
  contactButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#047b59',
  },
  footer: {
    paddingHorizontal: 20,
    paddingVertical: 20,
    backgroundColor: '#FFFFFF',
    marginTop: 20,
  },
  footerText: {
    fontSize: 12,
    color: '#888888',
    textAlign: 'center',
    marginBottom: 12,
  },
  footerLinks: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
  footerLink: {
    fontSize: 12,
    color: '#047b59',
    marginHorizontal: 12,
  },
});

export default LegalInformationScreen;