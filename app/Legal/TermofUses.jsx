import { useRef } from 'react';
import {
    SafeAreaView,
    ScrollView,
    StatusBar,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from 'react-native';

const TermsOfUseScreen = () => {
  const scrollViewRef = useRef(null);
  
  // Section positions for navigation
  const sectionRefs = {
    acceptance: useRef(null),
    prohibited: useRef(null),
    account: useRef(null),
    data: useRef(null),
    refund: useRef(null),
    modification: useRef(null),
    contact: useRef(null),
  };

  const scrollToSection = (sectionKey) => {
    if (sectionRefs[sectionKey]?.current) {
      sectionRefs[sectionKey].current.measureLayout(
        scrollViewRef.current,
        (x, y) => {
          scrollViewRef.current.scrollTo({ y: y - 20, animated: true });
        }
      );
    }
  };

  const QuickNavItem = ({ title, onPress }) => (
    <TouchableOpacity 
      style={styles.navItem} 
      onPress={onPress}
      activeOpacity={0.7}
    >
      <Text style={styles.navItemText}>{title}</Text>
      <Text style={styles.navArrow}>→</Text>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#fff" />
      
      <ScrollView 
        ref={scrollViewRef}
        style={styles.scrollView} 
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.header}>
          <Text style={styles.title}>Terms of Use</Text>
          <Text style={styles.lastUpdated}>Last updated: May 7th, 2025</Text>
          <Text style={styles.description}>
            Please read these terms carefully before using the Jet Shame service.
          </Text>
        </View>

        <View style={styles.quickNav}>
          <Text style={styles.quickNavTitle}>Quick Navigation:</Text>
          
          <QuickNavItem 
            title="Acceptance of Terms" 
            onPress={() => scrollToSection('acceptance')}
          />
          <QuickNavItem 
            title="Prohibited Use" 
            onPress={() => scrollToSection('prohibited')}
          />
          <QuickNavItem 
            title="Account and Access" 
            onPress={() => scrollToSection('account')}
          />
          <QuickNavItem 
            title="Data Usage Rights" 
            onPress={() => scrollToSection('data')}
          />
          <QuickNavItem 
            title="Refund and Payment Terms" 
            onPress={() => scrollToSection('refund')}
          />
          <QuickNavItem 
            title="Modification and Termination" 
            onPress={() => scrollToSection('modification')}
          />
          <QuickNavItem 
            title="Contact and Dispute Resolution" 
            onPress={() => scrollToSection('contact')}
          />
        </View>

        <View style={styles.content}>
          <View 
            ref={sectionRefs.acceptance}
            style={styles.section}
          >
            <Text style={styles.sectionTitle}>1. Acceptance of Terms</Text>
            <Text style={styles.paragraph}>
              By accessing or using the Jet Shame service, you agree to be bound by these Terms of Service. If you do not agree to all the terms of these Terms, you may not access the service.
            </Text>
            <Text style={styles.paragraph}>
              We reserve the right to refuse service to anyone for any reason at any time. We will provide notice of significant changes to our Terms of Service 30 days before they take effect.
            </Text>
          </View>

          <View 
            ref={sectionRefs.prohibited}
            style={styles.section}
          >
            <Text style={styles.sectionTitle}>2. Prohibited Use</Text>
            <Text style={styles.paragraph}>
              You agree not to use Jet Shame for any illegal purposes or to violate any laws in your jurisdiction.
            </Text>
            <Text style={styles.paragraph}>
              • Violate any applicable laws or regulations of any jurisdiction
            </Text>
            <Text style={styles.paragraph}>
              • Infringe on any proprietary rights of any party
            </Text>
            <Text style={styles.paragraph}>
              • Restrict or inhibit anyone's use or enjoyment of the service
            </Text>
            <Text style={styles.paragraph}>
              • Harm minors in any way
            </Text>
            <Text style={styles.paragraph}>
              • Impersonate any person or entity
            </Text>
            <Text style={styles.paragraph}>
              • Falsely state or misrepresent your affiliation with a person or entity
            </Text>
          </View>

          <View 
            ref={sectionRefs.account}
            style={styles.section}
          >
            <Text style={styles.sectionTitle}>3. Account and Access</Text>
            <Text style={styles.paragraph}>
              When you create an account with us, you must provide information that is accurate, complete, and current at all times. You are responsible for safeguarding the password and for the activities of termination of your account.
            </Text>
            <Text style={styles.paragraph}>
              You must notify us immediately upon becoming aware of any breach of security or unauthorized use.
            </Text>
            <Text style={styles.paragraph}>
              You may not use as a username the name of another person or entity or that is not lawfully available for use, a name or trademark that is subject to any rights of another person or entity.
            </Text>
          </View>

          <View 
            ref={sectionRefs.data}
            style={styles.section}
          >
            <Text style={styles.sectionTitle}>4. Data Usage Rights</Text>
            <Text style={styles.paragraph}>
              When you use our service, we may collect and process all rights and privileges. This data is personal information that is available within our service under your account.
            </Text>
            <Text style={styles.paragraph}>
              By using our service, you grant us the right to:
            </Text>
            <Text style={styles.paragraph}>
              • Store operational data with geolocation and timestamps
            </Text>
            <Text style={styles.paragraph}>
              • Use anonymized data for research and analytics
            </Text>
            <Text style={styles.paragraph}>
              • Share aggregated data with partners and law enforcement when required by our privacy policy
            </Text>
            <Text style={styles.paragraph}>
              • Deploy flight tracking information and emissions data
            </Text>
            <Text style={styles.paragraph}>
              For more information on how we handle your data, please visit our Privacy Policy.
            </Text>
          </View>

          <View 
            ref={sectionRefs.refund}
            style={styles.section}
          >
            <Text style={styles.sectionTitle}>5. Refund and Payment Terms</Text>
            <Text style={styles.paragraph}>
              Subscription payments are processed at the beginning of each billing cycle. By subscribing to Jet Shame Pro, you authorize us to charge your payment method on a recurring basis.
            </Text>
            <Text style={styles.paragraph}>
              We offer a 14-day money-back guarantee for new subscribers.
            </Text>
            <Text style={styles.paragraph}>
              Refunds after the 14-day period are issued at our discretion.
            </Text>
            <Text style={styles.paragraph}>
              Auto-renewal payment subscriptions are provided based on usage.
            </Text>
            <Text style={styles.paragraph}>
              We provide a pro-rated refund for any unused service time.
            </Text>
            <Text style={styles.paragraph}>
              To request a refund, please contact our support team with your account information and reason for the refund request.
            </Text>
          </View>

          <View 
            ref={sectionRefs.modification}
            style={styles.section}
          >
            <Text style={styles.sectionTitle}>6. Modification and Termination</Text>
            <Text style={styles.paragraph}>
              We reserve the right to modify or discontinue, temporarily or permanently, the service or any part of it without notice.
            </Text>
            <Text style={styles.paragraph}>
              We shall not be liable to you or to any third party for any modification, discontinuance, or termination of the service.
            </Text>
            <Text style={styles.paragraph}>
              We may terminate or suspend your account immediately, without prior notice or liability, for any reason whatsoever, including without limitation if you breach the Terms.
            </Text>
            <Text style={styles.paragraph}>
              Upon termination, your right to use the service will immediately cease. If you wish to terminate your account, you may simply discontinue using the service.
            </Text>
          </View>

          <View 
            ref={sectionRefs.contact}
            style={styles.section}
          >
            <Text style={styles.sectionTitle}>7. Contact and Dispute Resolution</Text>
            <Text style={styles.paragraph}>
              If you have any questions about these Terms, please contact us at:
            </Text>
            <Text style={styles.emailText}>
              support@jetshame.com
            </Text>
            <Text style={styles.paragraph}>
              Any disputes arising out of or relating to these Terms or the use of Jet Shame will be resolved through binding arbitration.
            </Text>
            <Text style={styles.paragraph}>
              Each party will bear its own costs to defend a good faith to resolve any dispute.
            </Text>
            <Text style={styles.paragraph}>
              Mediation - If negotiation fails, either will engage a neutral mediator.
            </Text>
            <Text style={styles.paragraph}>
              Arbitration - All unresolved Tax disputes will be resolved through final and binding arbitration.
            </Text>
            <Text style={styles.paragraph}>
              Any arbitration will be conducted in accordance with the rules of the American Arbitration Association. The arbitrator's decision will be enforced in any court having jurisdiction thereof.
            </Text>
            <Text style={styles.paragraph}>
              By continuing to use Jet Shame, you acknowledge that you have read and agree to be bound by our Terms of Service.
            </Text>
          </View>

          <View style={styles.footer}>
            <Text style={styles.footerLinks}>
              Terms        Privacy        Help Center
            </Text>
            <Text style={styles.copyright}>
              © 2025 Jet Shame All Rights Reserved.
            </Text>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  scrollView: {
    flex: 1,
  },
  header: {
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 16,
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
    marginBottom: 12,
  },
  description: {
    fontSize: 16,
    color: '#333',
    lineHeight: 22,
  },
  quickNav: {
    paddingHorizontal: 20,
    paddingVertical: 16,
    backgroundColor: '#f8f9fa',
    marginHorizontal: 20,
    borderRadius: 8,
    marginBottom: 20,
  },
  quickNavTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#000',
    marginBottom: 12,
  },
  navItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 10,
    paddingHorizontal: 4,
  },
  navItemText: {
    fontSize: 14,
    color: '#007AFF',
    flex: 1,
  },
  navArrow: {
    fontSize: 16,
    color: '#007AFF',
    fontWeight: '600',
    marginLeft: 10,
  },
  content: {
    paddingHorizontal: 20,
    paddingBottom: 40,
  },
  section: {
    marginBottom: 32,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#000',
    marginBottom: 16,
  },
  paragraph: {
    fontSize: 14,
    color: '#333',
    lineHeight: 20,
    marginBottom: 12,
  },
  emailText: {
    fontSize: 14,
    color: '#007AFF',
    lineHeight: 20,
    marginBottom: 12,
  },
  footer: {
    marginTop: 20,
    alignItems: 'center',
  },
  footerLinks: {
    fontSize: 14,
    color: '#007AFF',
    marginBottom: 8,
  },
  copyright: {
    fontSize: 12,
    color: '#666',
    marginBottom: 20,
  },
});

export default TermsOfUseScreen;