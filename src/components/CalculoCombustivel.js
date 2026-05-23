import { useState } from 'react';
import { StyleSheet, Text, View, } from 'react-native';

export default function ResultCard({ combustivel, porcentagem }) {
  return (
    <View style={styles.resultCard}>
      <Text style={styles.resultTitle}>
        Abasteça com: <Text style={styles.boldText}>{combustivel}</Text>
      </Text>
      
      <Text style={styles.resultSubtitle}>
        O {combustivel} está custando {porcentagem}% da Gasolina.
      </Text>
    </View>
  );
}
const styles = StyleSheet.create({
  resultCard: {
    backgroundColor: '#D37B00',
    borderColor: '#000000',
    borderWidth: 1.5,
    padding: 20,
    width: '90%',
    borderRadius: 4,
    marginTop: 25,
  },
  resultTitle: { fontSize: 24, color: '#fff' },
  resultSubtitle: { fontSize: 18, color: '#fff', marginTop: 10 },
  boldText: { fontWeight: 'bold' }
});