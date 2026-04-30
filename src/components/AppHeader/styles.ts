import { StyleSheet } from 'react-native';

export default StyleSheet.create({
  container: {
    height: 56,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },

  backButton: {
    width: 40,
  },

  backText: {
    fontSize: 22,
    color: '#4285F4',
  },

  title: {
    fontSize: 18,
    fontWeight: '600',
    color: '#000',
  },

  placeholder: {
    width: 40,
  },
});