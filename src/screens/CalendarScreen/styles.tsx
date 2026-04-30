import { StyleSheet } from 'react-native';

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },

  empty: {
    textAlign: 'center',
    marginTop: 20,
    color: '#666',
  },

  eventCard: {
    backgroundColor: '#f5f5f5',
    padding: 14,
    borderRadius: 8,
    marginBottom: 10,
  },

  eventTitle: {
    fontSize: 16,
    fontWeight: '600',
  },

  eventTime: {
    fontSize: 12,
    color: '#666',
    marginTop: 4,
  },
  createButton: {
  backgroundColor: '#34A853',
  margin: 16,
  padding: 14,
  borderRadius: 8,
  alignItems: 'center',
},

createText: {
  color: '#fff',
  fontWeight: '600',
},

modalContainer: {
  flex: 1,
  backgroundColor: 'rgba(0,0,0,0.5)',
  justifyContent: 'center',
  padding: 20,
},

modalContent: {
  backgroundColor: '#fff',
  borderRadius: 10,
  padding: 20,
},

modalTitle: {
  fontSize: 18,
  fontWeight: '700',
  marginBottom: 15,
},

input: {
  borderWidth: 1,
  borderColor: '#ddd',
  borderRadius: 6,
  padding: 12,
  marginBottom: 12,
  justifyContent: 'center',
},

saveBtn: {
  backgroundColor: '#4285F4',
  padding: 12,
  borderRadius: 6,
  alignItems: 'center',
},

saveText: {
  color: '#fff',
  fontWeight: '600',
},

cancelBtn: {
  marginTop: 10,
  alignItems: 'center',
},

cancelText: {
  color: '#e53935',
},
row: {
  flexDirection: 'row',
  alignItems: 'center',
},

deleteBtn: {
  backgroundColor: '#e53935',
  paddingVertical: 6,
  paddingHorizontal: 10,
  borderRadius: 6,
},

deleteText: {
  color: '#fff',
  fontSize: 12,
  fontWeight: '600',
}
});

export default styles;