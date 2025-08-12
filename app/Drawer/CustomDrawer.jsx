// CustomDrawer.js
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router'; // ✅ Expo Router import
import { useEffect, useRef } from 'react';
import {
  Animated,
  Dimensions,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';

const { width: SCREEN_WIDTH } = Dimensions.get('window');
const DRAWER_WIDTH = SCREEN_WIDTH * 0.55;

const CustomDrawer = ({ isOpen, onToggle }) => {
  const slideAnim = useRef(new Animated.Value(-DRAWER_WIDTH)).current;
  const overlayOpacity = useRef(new Animated.Value(0)).current;

  const navigationItems = [
    { icon: 'home-outline', label: 'Home', route: '/' },
    { icon: 'mail-outline', label: 'Inbox', route: '/Inbox' },
    { icon: 'list-outline', label: 'To Do', route: '/ToDo' },
    { icon: 'bookmark-outline', label: 'Booklet', route: '/Booklet' },
  ];

  const settingsItems = [
    { icon: 'notifications-outline', label: 'Legal', route: '/Legal/LegalInformation' },
    { icon: 'shield-outline', label: 'Privacy', route: '/Legal/PrivacyPolicy' },
    { icon: 'information-circle-outline', label: 'Term of Uses', route: '/Legal/TermofUses' }, // ✅ Correct Expo Router route
    { icon: 'information-circle-outline', label: 'Contact', route: '/Legal/Contact' },
  ];

  useEffect(() => {
    const toValue = isOpen ? 0 : -DRAWER_WIDTH;
    const overlayValue = isOpen ? 0.5 : 0;

    Animated.parallel([
      Animated.timing(slideAnim, {
        toValue,
        duration: 100,
        useNativeDriver: true,
      }),
      Animated.timing(overlayOpacity, {
        toValue: overlayValue,
        duration: 100,
        useNativeDriver: true,
      }),
    ]).start();
  }, [isOpen]);

  // ✅ Expo Router navigation
  const handleNavClick = (route) => {
    router.push(route);
    onToggle();
  };

  if (!isOpen) return null;

  return (
    <>
      {/* Overlay */}
      <Animated.View style={[styles.overlay, { opacity: overlayOpacity }]}>
        <TouchableOpacity style={styles.overlayTouchable} onPress={onToggle} activeOpacity={1} />
      </Animated.View>

      {/* Drawer */}
      <Animated.View style={[styles.drawer, { transform: [{ translateX: slideAnim }] }]}>
        {/* App Header */}
        <View style={styles.profileSection}>
          <Text style={styles.appName}>JetTracker</Text>
        </View>

        {/* Drawer Content */}
        <ScrollView style={styles.drawerContent} showsVerticalScrollIndicator={false}>
          {/* Main Navigation */}
          <View style={styles.navigationSection}>
            {navigationItems.map((item, index) => (
              <TouchableOpacity
                key={index}
                style={styles.navItem}
                onPress={() => handleNavClick(item.route)}
                activeOpacity={0.6}
              >
                <View style={styles.navIconContainer}>
                  <Ionicons name={item.icon} size={20} color="#666666" />
                </View>
                <Text style={styles.navLabel}>{item.label}</Text>
              </TouchableOpacity>
            ))}
          </View>

          {/* Settings Section */}
          <View style={styles.settingsSection}>
            <Text style={styles.sectionTitle}>Settings</Text>
            {settingsItems.map((item, index) => (
              <TouchableOpacity
                key={index}
                style={styles.navItem}
                onPress={() => handleNavClick(item.route)}
                activeOpacity={0.6}
              >
                <View style={styles.navIconContainer}>
                  <Ionicons name={item.icon} size={20} color="#666666" />
                </View>
                <Text style={styles.navLabel}>{item.label}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </ScrollView>
      </Animated.View>
    </>
  );
};

const styles = StyleSheet.create({
  overlay: { position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, backgroundColor: '#000', zIndex: 1000 },
  overlayTouchable: { flex: 1 },
  drawer: {
    position: 'absolute', top: 0, left: 0, bottom: 0,
    width: DRAWER_WIDTH, backgroundColor: '#fff', zIndex: 1001,
    elevation: 8, shadowColor: '#000', shadowOffset: { width: 2, height: 0 },
    shadowOpacity: 0.1, shadowRadius: 8,
  },
  profileSection: {
    paddingTop: StatusBar.currentHeight ? StatusBar.currentHeight + 24 : 24,
    paddingHorizontal: 24, paddingVertical: 20, backgroundColor: '#047b59',
    borderBottomWidth: 2, borderBottomColor: '#047b59', alignItems: 'center', justifyContent: 'center',
  },
  appName: { fontSize: 24, fontWeight: 'bold', color: '#fff', textAlign: 'center' },
  drawerContent: { flex: 1 },
  navigationSection: { paddingTop: 8 },
  settingsSection: { paddingTop: 24 },
  sectionTitle: {
    fontSize: 14, fontWeight: '500', color: '#9CA3AF',
    paddingHorizontal: 24, paddingBottom: 8, textTransform: 'uppercase', letterSpacing: 0.5,
  },
  navItem: { flexDirection: 'row', alignItems: 'center', paddingVertical: 16, paddingHorizontal: 24 },
  navIconContainer: { width: 24, alignItems: 'center', marginRight: 16 },
  navLabel: { fontSize: 16, color: '#374151', fontWeight: '400' },
});

export default CustomDrawer;
