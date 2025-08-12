import { useState } from 'react';
import {
    Dimensions,
    SafeAreaView,
    ScrollView,
    StatusBar,
    StyleSheet,
    Text,
    TouchableOpacity,
    View
} from 'react-native';

const { width } = Dimensions.get('window');

const JetTrackerPricing = () => {
  const [billingPeriod, setBillingPeriod] = useState('Monthly');
  const [expandedFAQ, setExpandedFAQ] = useState(null);

  const plans = {
    Monthly: {
      basic: { price: 'Free', period: '' },
      pro: { price: '$29', period: '/mo' },
      enterprise: { price: '$99', period: '/mo' }
    },
    Annually: {
      basic: { price: 'Free', period: '' },
      pro: { price: '$290', period: '/year' },
      enterprise: { price: '$990', period: '/year' }
    }
  };

  const faqData = [
    {
      question: "Can I switch plans later?",
      answer: "Yes, you can upgrade or downgrade your plan at any time. Changes will be reflected in your next billing cycle."
    },
    {
      question: "What payment methods do you accept?",
      answer: "We accept all major credit cards, PayPal, and wire transfers for enterprise customers."
    },
    {
      question: "Is there a refund policy?",
      answer: "Yes, we offer a 30-day money-back guarantee for all paid plans."
    }
  ];

  const CheckIcon = () => (
    <Text style={styles.checkIcon}>✓</Text>
  );

  const MenuIcon = () => (
    <View style={styles.menuIcon}>
      <View style={styles.menuLine} />
      <View style={styles.menuLine} />
      <View style={styles.menuLine} />
    </View>
  );

  const toggleFAQ = (index) => {
    setExpandedFAQ(expandedFAQ === index ? null : index);
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#ffffff" />
      
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.logoContainer}>
          <View style={styles.logo}>
            <Text style={styles.logoText}>✈</Text>
          </View>
          <Text style={styles.logoTitle}>JetTracker</Text>
        </View>
        <TouchableOpacity>
          <MenuIcon />
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {/* Title Section */}
        <View style={styles.titleSection}>
          <Text style={styles.title}>Simple, Transparent Pricing</Text>
          <Text style={styles.subtitle}>Choose the plan that fits your tracking needs</Text>
        </View>

        {/* Billing Toggle */}
        <View style={styles.billingToggle}>
          <TouchableOpacity
            style={[
              styles.toggleButton,
              billingPeriod === 'Monthly' && styles.activeToggle
            ]}
            onPress={() => setBillingPeriod('Monthly')}
          >
            <Text style={[
              styles.toggleText,
              billingPeriod === 'Monthly' && styles.activeToggleText
            ]}>
              Monthly
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[
              styles.toggleButton,
              billingPeriod === 'Annually' && styles.activeToggle
            ]}
            onPress={() => setBillingPeriod('Annually')}
          >
            <Text style={[
              styles.toggleText,
              billingPeriod === 'Annually' && styles.activeToggleText
            ]}>
              Annually
            </Text>
          </TouchableOpacity>
        </View>

        {/* Basic Plan */}
        <View style={styles.planCard}>
          <View style={styles.planHeader}>
            <View>
              <Text style={styles.planName}>Basic</Text>
              <Text style={styles.planDescription}>For casual tracking</Text>
            </View>
            <View style={styles.priceContainer}>
              <Text style={styles.price}>{plans[billingPeriod].basic.price}</Text>
              <Text style={styles.period}>{plans[billingPeriod].basic.period}</Text>
            </View>
          </View>
          
          <View style={styles.featuresList}>
            <View style={styles.feature}>
              <CheckIcon />
              <Text style={styles.featureText}>Basic flight tracking</Text>
            </View>
            <View style={styles.feature}>
              <CheckIcon />
              <Text style={styles.featureText}>1 aircraft on watchlist</Text>
            </View>
            <View style={styles.feature}>
              <CheckIcon />
              <Text style={styles.featureText}>Basic CO₂ calculations</Text>
            </View>
          </View>
          
          <TouchableOpacity style={styles.basicButton}>
            <Text style={styles.basicButtonText}>Get Started</Text>
          </TouchableOpacity>
        </View>

        {/* Pro Plan */}
        <View style={[styles.planCard, styles.proPlan]}>
          <View style={styles.planHeader}>
            <View>
              <Text style={styles.planName}>Pro</Text>
              <Text style={styles.planDescription}>For active trackers</Text>
            </View>
            <View style={styles.priceContainer}>
              <Text style={styles.price}>{plans[billingPeriod].pro.price}</Text>
              <Text style={styles.period}>{plans[billingPeriod].pro.period}</Text>
            </View>
          </View>
          
          <View style={styles.featuresList}>
            <View style={styles.feature}>
              <CheckIcon />
              <Text style={styles.featureText}>Unlimited tail number lookups</Text>
            </View>
            <View style={styles.feature}>
              <CheckIcon />
              <Text style={styles.featureText}>Full leaderboard access</Text>
            </View>
            <View style={styles.feature}>
              <CheckIcon />
              <Text style={styles.featureText}>5 aircraft watchlist</Text>
            </View>
            <View style={styles.feature}>
              <CheckIcon />
              <Text style={styles.featureText}>Email flight alerts</Text>
            </View>
          </View>
          
          <TouchableOpacity style={styles.proButton}>
            <Text style={styles.proButtonText}>Get Pro Access</Text>
          </TouchableOpacity>
        </View>

        {/* Enterprise Plan */}
        <View style={styles.planCard}>
          <View style={styles.planHeader}>
            <View>
              <Text style={styles.planName}>Enterprise</Text>
              <Text style={styles.planDescription}>Additional cost at $79 per month</Text>
            </View>
            <View style={styles.priceContainer}>
              <Text style={styles.price}>{plans[billingPeriod].enterprise.price}</Text>
              <Text style={styles.period}>{plans[billingPeriod].enterprise.period}</Text>
            </View>
          </View>
          
          <View style={styles.featuresList}>
            <View style={styles.feature}>
              <CheckIcon />
              <Text style={styles.featureText}>Unlimited tail number lookups</Text>
            </View>
            <View style={styles.feature}>
              <CheckIcon />
              <Text style={styles.featureText}>Full leaderboard access</Text>
            </View>
            <View style={styles.feature}>
              <CheckIcon />
              <Text style={styles.featureText}>Unlimited watchlist</Text>
            </View>
            <View style={styles.feature}>
              <CheckIcon />
              <Text style={styles.featureText}>Export reports as PDF and CSV</Text>
            </View>
          </View>
          
          <TouchableOpacity style={styles.enterpriseButton}>
            <Text style={styles.enterpriseButtonText}>Get Enterprise Access</Text>
          </TouchableOpacity>
        </View>

        {/* FAQ Section */}
        <View style={styles.faqSection}>
          <Text style={styles.faqTitle}>Frequently Asked Questions</Text>
          
          {faqData.map((faq, index) => (
            <TouchableOpacity
              key={index}
              style={styles.faqItem}
              onPress={() => toggleFAQ(index)}
            >
              <Text style={styles.faqQuestion}>{faq.question}</Text>
              {expandedFAQ === index && (
                <Text style={styles.faqAnswer}>{faq.answer}</Text>
              )}
            </TouchableOpacity>
          ))}
        </View>

        {/* Footer */}
        <View style={styles.footer}>
          <View style={styles.footerLogo}>
            <View style={styles.logo}>
              <Text style={styles.logoText}>✈</Text>
            </View>
          </View>
          <Text style={styles.footerTagline}>Making private jet emissions transparent</Text>
          <Text style={styles.copyright}>© 2025 JetTracker. All rights reserved.</Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ffffff',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 15,
    backgroundColor: '#ffffff',
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  logoContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  logo: {
    width: 32,
    height: 32,
    backgroundColor: '#10b981',
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 8,
  },
  logoText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  logoTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#111827',
  },
  menuIcon: {
    width: 24,
    height: 24,
    justifyContent: 'space-around',
    alignItems: 'center',
  },
  menuLine: {
    width: 20,
    height: 2,
    backgroundColor: '#6b7280',
    borderRadius: 1,
  },
  scrollView: {
    flex: 1,
  },
  titleSection: {
    paddingHorizontal: 20,
    paddingVertical: 30,
    alignItems: 'center',
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#111827',
    textAlign: 'center',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: '#6b7280',
    textAlign: 'center',
  },
  billingToggle: {
    flexDirection: 'row',
    backgroundColor: '#f3f4f6',
    borderRadius: 8,
    marginHorizontal: 20,
    marginBottom: 30,
    padding: 4,
  },
  toggleButton: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 6,
    alignItems: 'center',
  },
  activeToggle: {
    backgroundColor: '#ffffff',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  toggleText: {
    fontSize: 16,
    color: '#6b7280',
    fontWeight: '500',
  },
  activeToggleText: {
    color: '#111827',
    fontWeight: '600',
  },
  planCard: {
    backgroundColor: '#ffffff',
    marginHorizontal: 20,
    marginBottom: 20,
    borderRadius: 12,
    padding: 24,
    borderWidth: 1,
    borderColor: '#e5e7eb',
  },
  proPlan: {
    backgroundColor: '#f0fdf4',
    borderColor: '#10b981',
    borderWidth: 2,
  },
  planHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 24,
  },
  planName: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#111827',
    marginBottom: 4,
  },
  planDescription: {
    fontSize: 14,
    color: '#6b7280',
  },
  priceContainer: {
    flexDirection: 'row',
    alignItems: 'baseline',
  },
  price: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#111827',
  },
  period: {
    fontSize: 16,
    color: '#6b7280',
    marginLeft: 2,
  },
  featuresList: {
    marginBottom: 24,
  },
  feature: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  checkIcon: {
    fontSize: 16,
    color: '#10b981',
    fontWeight: 'bold',
    marginRight: 12,
    width: 20,
  },
  featureText: {
    fontSize: 16,
    color: '#374151',
    flex: 1,
  },
  basicButton: {
    backgroundColor: '#ffffff',
    borderWidth: 2,
    borderColor: '#10b981',
    borderRadius: 8,
    paddingVertical: 16,
    alignItems: 'center',
  },
  basicButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#10b981',
  },
  proButton: {
    backgroundColor: '#10b981',
    borderRadius: 8,
    paddingVertical: 16,
    alignItems: 'center',
  },
  proButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#ffffff',
  },
  enterpriseButton: {
    backgroundColor: '#ffffff',
    borderWidth: 1,
    borderColor: '#d1d5db',
    borderRadius: 8,
    paddingVertical: 16,
    alignItems: 'center',
  },
  enterpriseButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#6b7280',
  },
  faqSection: {
    paddingHorizontal: 20,
    paddingVertical: 30,
  },
  faqTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#111827',
    marginBottom: 20,
  },
  faqItem: {
    marginBottom: 20,
  },
  faqQuestion: {
    fontSize: 16,
    fontWeight: '600',
    color: '#111827',
    marginBottom: 8,
  },
  faqAnswer: {
    fontSize: 14,
    color: '#6b7280',
    lineHeight: 20,
  },
  footer: {
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 40,
    backgroundColor: '#f9fafb',
    marginTop: 20,
  },
  footerLogo: {
    marginBottom: 12,
  },
  footerTagline: {
    fontSize: 14,
    color: '#6b7280',
    marginBottom: 8,
  },
  copyright: {
    fontSize: 12,
    color: '#9ca3af',
  },
});

export default JetTrackerPricing;