import { StyleSheet } from 'react-native';

export default StyleSheet.create({
  container: { flex: 1, padding: 16 },

  back: {
    color: '#4285F4',
    marginBottom: 10,
  },

  empty: {
    textAlign: 'center',
    marginTop: 20,
  },

  fileCard: {
    padding: 12,
    borderWidth: 1,
    borderColor: '#eee',
    marginBottom: 10,
    borderRadius: 8,
  },

  fileName: {
    fontSize: 16,
    fontWeight: '600',
  },

  actions: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 10,
    gap: 10,
  },

  input: {
    borderWidth: 1,
    borderColor: '#ddd',
    padding: 6,
    flex: 1,
    borderRadius: 6,
  },

  uploadBtn: {
    backgroundColor: '#4285F4',
    padding: 14,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 10,
  },

  uploadText: {
    color: '#fff',
    fontWeight: '600',
  },
});