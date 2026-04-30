import { StyleSheet } from 'react-native';

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    padding: 20,
  },

  title: {
    fontSize: 26,
    fontWeight: '700',
    marginBottom: 30,
  },

  card: {
    backgroundColor: '#4285F4',
    padding: 18,
    borderRadius: 10,
    marginBottom: 15,
  },

  cardText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },

  logout: {
    marginTop: 40,
    padding: 14,
    borderRadius: 8,
    backgroundColor: '#e53935',
    alignItems: 'center',
  },

  logoutText: {
    color: '#fff',
    fontWeight: '600',
  },
});

export default styles;