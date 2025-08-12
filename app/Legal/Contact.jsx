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

// Elegant Icon components
const PressIcon = () => (
  <View style={[styles.categoryIcon, { backgroundColor: '#3B82F6' }]}>
    <Text style={styles.elegantIconText}>📰</Text>
  </View>
);

const BugsIcon = () => (
  <View style={[styles.categoryIcon, { backgroundColor: '#EF4444' }]}>
    <Text style={styles.elegantIconText}>🪲</Text>
  </View>
);

const TipsIcon = () => (
  <View style={[styles.categoryIcon, { backgroundColor: '#10B981' }]}>
    <Text style={styles.elegantIconText}>💡</Text>
  </View>
);

const SupportIcon = () => (
  <View style={[styles.categoryIcon, { backgroundColor: '#F59E0B' }]}>
    <Text style={styles.elegantIconText}>🛠️</Text>
  </View>
);

const ClockIcon = () => (
  <View style={[styles.responseIcon, { backgroundColor: '#10B981' }]}>
    <Text style={styles.elegantIconText}>⏳</Text>
  </View>
);

const EmailIcon = () => (
  <View style={[styles.contactIcon, { backgroundColor: '#10B981' }]}>
    <Text style={styles.elegantIconText}>📧</Text>
  </View>
);

const HeadphonesIcon = () => (
  <View style={[styles.contactIcon, { backgroundColor: '#10B981' }]}>
    <Text style={styles.elegantIconText}>🎧</Text>
  </View>
);

const ChevronDownIcon = () => (
  <Text style={styles.chevronDown}>▾</Text>
);

export default function ContactUsScreen() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    topic: 'Press Inquiry',
    message: ''
  });

  const [showTopicDropdown, setShowTopicDropdown] = useState(false);

  const topics = ['Press Inquiry', 'Bug Report', 'Tips & Suggestions', 'Support Request'];

  const handleInputChange = (field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleTopicSelect = (topic) => {
    setFormData(prev => ({
      ...prev,
      topic: topic
    }));
    setShowTopicDropdown(false);
  };

  const validateForm = () => {
    if (!formData.name.trim()) {
      Alert.alert('Error', 'Please enter your name');
      return false;
    }
    if (!formData.email.trim()) {
      Alert.alert('Error', 'Please enter your email');
      return false;
    }
    if (!/\S+@\S+\.\S+/.test(formData.email)) {
      Alert.alert('Error', 'Please enter a valid email address');
      return false;
    }
    if (!formData.message.trim()) {
      Alert.alert('Error', 'Please enter a message');
      return false;
    }
    return true;
  };

  const handleSubmit = () => {
    if (validateForm()) {
      Alert.alert('Success', 'Your message has been sent! We will respond within 72 hours.');
      setFormData({
        name: '',
        email: '',
        topic: 'Press Inquiry',
        message: ''
      });
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#ffffff" />
      
      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {/* Title Section */}
        <View style={styles.titleSection}>
          <Text style={styles.title}>Contact Us</Text>
          <Text style={styles.subtitle}>
            Reach out with questions, press inquiries, tips, or feedback.
          </Text>
        </View>

        {/* Category Icons */}
        <View style={styles.categoriesContainer}>
          <View style={styles.categoryItem}>
            <PressIcon />
            <Text style={styles.categoryText}>Press</Text>
          </View>
          <View style={styles.categoryItem}>
            <BugsIcon />
            <Text style={styles.categoryText}>Bugs</Text>
          </View>
          <View style={styles.categoryItem}>
            <TipsIcon />
            <Text style={styles.categoryText}>Tips</Text>
          </View>
          <View style={styles.categoryItem}>
            <SupportIcon />
            <Text style={styles.categoryText}>Support</Text>
          </View>
        </View>

        {/* Contact Form */}
        <View style={styles.formContainer}>
          <Text style={styles.formTitle}>Send us a message</Text>

          {/* Name Field */}
          <View style={styles.inputGroup}>
            <Text style={styles.label}>Name</Text>
            <TextInput
              style={styles.input}
              placeholder="Your name"
              value={formData.name}
              onChangeText={(value) => handleInputChange('name', value)}
              placeholderTextColor="#9CA3AF"
            />
          </View>

          {/* Email Field */}
          <View style={styles.inputGroup}>
            <Text style={styles.label}>
              Email<Text style={styles.required}>*</Text>
            </Text>
            <TextInput
              style={styles.input}
              placeholder="your@email.com"
              value={formData.email}
              onChangeText={(value) => handleInputChange('email', value)}
              keyboardType="email-address"
              autoCapitalize="none"
              placeholderTextColor="#9CA3AF"
            />
          </View>

          {/* Topic Dropdown */}
          <View style={styles.inputGroup}>
            <Text style={styles.label}>Topic</Text>
            <TouchableOpacity
              style={styles.dropdown}
              onPress={() => setShowTopicDropdown(!showTopicDropdown)}
            >
              <Text style={styles.dropdownText}>{formData.topic}</Text>
              <ChevronDownIcon />
            </TouchableOpacity>
            
            {showTopicDropdown && (
              <View style={styles.dropdownOptions}>
                {topics.map((topic, index) => (
                  <TouchableOpacity
                    key={index}
                    style={styles.dropdownOption}
                    onPress={() => handleTopicSelect(topic)}
                  >
                    <Text style={styles.dropdownOptionText}>{topic}</Text>
                  </TouchableOpacity>
                ))}
              </View>
            )}
          </View>

          {/* Message Field */}
          <View style={styles.inputGroup}>
            <Text style={styles.label}>Message</Text>
            <TextInput
              style={[styles.input, styles.messageInput]}
              placeholder="Your message here..."
              value={formData.message}
              onChangeText={(value) => handleInputChange('message', value)}
              multiline
              numberOfLines={6}
              textAlignVertical="top"
              placeholderTextColor="#9CA3AF"
            />
          </View>

          {/* Submit Button */}
          <TouchableOpacity style={styles.submitButton} onPress={handleSubmit}>
            <Text style={styles.submitButtonText}>Send Message</Text>
          </TouchableOpacity>
        </View>

        {/* Response Time */}
        <View style={styles.responseTimeContainer}>
          <ClockIcon />
          <View style={styles.responseTimeContent}>
            <Text style={styles.responseTimeTitle}>Response Time</Text>
            <Text style={styles.responseTimeText}>We aim to respond within 72 hours.</Text>
          </View>
        </View>

        {/* Alternative Contact */}
        <View style={styles.alternativeContactContainer}>
          <Text style={styles.alternativeTitle}>Alternative Contact</Text>
          
          <View style={styles.contactItem}>
            <EmailIcon />
            <View style={styles.contactContent}>
              <Text style={styles.contactLabel}>Press Inquiries</Text>
              <Text style={styles.contactValue}>press@jetshame.com</Text>
            </View>
          </View>
          
          <View style={styles.contactItem}>
            <HeadphonesIcon />
            <View style={styles.contactContent}>
              <Text style={styles.contactLabel}>Support</Text>
              <Text style={styles.contactValue}>support@jetshame.com</Text>
            </View>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ffffff',
  },
  scrollView: {
    flex: 1,
  },
  titleSection: {
    paddingHorizontal: 20,
    paddingTop: 30,
    paddingBottom: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#111827',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: '#6B7280',
    lineHeight: 24,
  },
  categoriesContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingHorizontal: 20,
    paddingVertical: 20,
  },
  categoryItem: {
    alignItems: 'center',
  },
  categoryIcon: {
    width: 48,
    height: 48,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  elegantIconText: {
    fontSize: 24,
    fontWeight: '400',
  },
  categoryText: {
    fontSize: 12,
    color: '#6B7280',
    fontWeight: '500',
  },
  formContainer: {
    paddingHorizontal: 20,
    paddingVertical: 20,
  },
  formTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#111827',
    marginBottom: 20,
  },
  inputGroup: {
    marginBottom: 20,
  },
  label: {
    fontSize: 14,
    fontWeight: '500',
    color: '#374151',
    marginBottom: 8,
  },
  required: {
    color: '#EF4444',
  },
  input: {
    borderWidth: 1,
    borderColor: '#D1D5DB',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 12,
    fontSize: 16,
    color: '#111827',
    backgroundColor: '#ffffff',
  },
  messageInput: {
    height: 120,
    textAlignVertical: 'top',
  },
  dropdown: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderWidth: 1,
    borderColor: '#D1D5DB',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 12,
    backgroundColor: '#ffffff',
  },
  dropdownText: {
    fontSize: 16,
    color: '#111827',
  },
  chevronDown: {
    fontSize: 14,
    color: '#6B7280',
    fontWeight: '300',
  },
  dropdownOptions: {
    position: 'absolute',
    top: 70,
    left: 0,
    right: 0,
    backgroundColor: '#ffffff',
    borderWidth: 1,
    borderColor: '#D1D5DB',
    borderRadius: 8,
    zIndex: 1000,
    elevation: 5,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  dropdownOption: {
    paddingHorizontal: 12,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#F3F4F6',
  },
  dropdownOptionText: {
    fontSize: 16,
    color: '#111827',
  },
  submitButton: {
    backgroundColor: '#10B981',
    borderRadius: 8,
    paddingVertical: 16,
    alignItems: 'center',
    marginTop: 10,
  },
  submitButtonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '600',
  },
  responseTimeContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 20,
    backgroundColor: '#F0FDF4',
    marginHorizontal: 20,
    borderRadius: 12,
    marginTop: 20,
  },
  responseIcon: {
    width: 40,
    height: 40,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  responseTimeContent: {
    flex: 1,
  },
  responseTimeTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#111827',
    marginBottom: 2,
  },
  responseTimeText: {
    fontSize: 14,
    color: '#6B7280',
  },
  alternativeContactContainer: {
    paddingHorizontal: 20,
    paddingTop: 30,
    paddingBottom: 40,
  },
  alternativeTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#111827',
    marginBottom: 20,
  },
  contactItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  contactIcon: {
    width: 40,
    height: 40,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  contactIconText: {
    fontSize: 18,
    fontWeight: '400',
  },
  contactContent: {
    flex: 1,
  },
  contactLabel: {
    fontSize: 14,
    color: '#6B7280',
    marginBottom: 2,
  },
  contactValue: {
    fontSize: 14,
    fontWeight: '500',
    color: '#111827',
  },
});