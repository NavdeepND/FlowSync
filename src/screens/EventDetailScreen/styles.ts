import { StyleSheet } from 'react-native';

export default StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#fff',
  },

  title: {
    fontSize: 22,
    fontWeight: '700',
    color: '#000',
    marginBottom: 10,
  },

  dateText: {
    fontSize: 14,
    color: '#555',
    marginBottom: 20,
  },

  input: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    padding: 12,
    marginBottom: 12,
    justifyContent: 'center',
  },

  button: {
    padding: 14,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 10,
  },

  editButton: {
    backgroundColor: '#4285F4',
  },

  updateButton: {
    backgroundColor: '#34A853',
  },

  cancelButton: {
    marginTop: 12,
  },

  buttonText: {
    color: '#fff',
    fontWeight: '600',
    fontSize: 16,
  },

  cancelText: {
    color: 'red',
    textAlign: 'center',
    fontWeight: '500',
    fontSize: 14,
  },
  backButton: {
  marginBottom: 15,
},

backText: {
  fontSize: 16,
  color: '#4285F4',
  fontWeight: '600',
},
});