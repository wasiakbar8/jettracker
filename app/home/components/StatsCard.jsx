import { Ionicons } from '@expo/vector-icons';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

const Header = () => {
  return (
    <View style={styles.header}>
      <View style={styles.headerLeft}>
        <TouchableOpacity>
          <Ionicons name="menu" size={24} color="white" />
        </TouchableOpacity>
        <Text style={styles.logo}>CarbonSky</Text>
        <Text style={styles.logoSub}>Index</Text>
      </View>
      <TouchableOpacity style={styles.signUpButton}>
        <Text style={styles.signUpText}>Sign Up</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  header: {
    backgroundColor: '#1a4a3a',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 15,
    paddingTop: 20,
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  logo: {
    color: 'white',
    fontSize: 18,
    fontWeight: 'bold',
    marginLeft: 15,
  },
  logoSub: {
    color: '#b0c4bc',
    fontSize: 18,
    fontWeight: 'normal',
  },
  signUpButton: {
    backgroundColor: '#2d5a4a',
    paddingHorizontal: 20,
    paddingVertical: 8,
    borderRadius: 20,
  },
  signUpText: {
    color: 'white',
    fontSize: 14,
    fontWeight: '600',
  },
});

export default Header;