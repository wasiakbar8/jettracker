import { Ionicons } from '@expo/vector-icons';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

const Header = () => {
  return (
    <View style={styles.header}>
      <View style={styles.headerLeft}>
        <TouchableOpacity>
          <Ionicons name="menu" size={24} color="black" />
        </TouchableOpacity>
        <Text style={styles.logo}>Carbon<Text style={{ color: '#047b59' }}>Sky</Text></Text>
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
    backgroundColor: 'white',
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
    color: "white"
  },
  logo: {
    color: 'black',
    fontSize: 18,
    fontWeight: 'bold',
    marginLeft: 15,
  },
  logoSub: {
    color: 'black',
    fontSize: 18,
    fontWeight: 'normal',
  },
  signUpButton: {
    backgroundColor: '#047b59',
    paddingHorizontal: 20,
    paddingVertical: 8,
    borderRadius: 10,
  },
  signUpText: {
    color: 'white',
    fontSize: 14,
    fontWeight: '600',
  },
});

export default Header;