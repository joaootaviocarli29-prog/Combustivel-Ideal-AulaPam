import { useState } from 'react';
import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, Image, TextInput, TouchableOpacity } from 'react-native';
import CalculoCombustivel from './CalculoCombustivel';

export default function App() {
  const [alcool, setAlcool] = useState('');
  const [gasolina, setGasolina] = useState('');
  const [mostrarResultado, setMostrarResultado] = useState(false);

  const [resultadoCombustivel, setResultadoCombustivel] = useState('');
  const [porcentagem, setPorcentagem] = useState('');

  const verificarVantagem = () => {
    const precoEtanol = parseFloat(alcool.replace(',', '.'));
    const precoGasolina = parseFloat(gasolina.replace(',', '.'));

    const divisao = precoEtanol / precoGasolina;
    
    //Salva a porcentagem para exibir no resultado
    setPorcentagem((divisao * 100).toFixed(1));

    if (divisao < 0.7) {
      setResultadoCombustivel('Etanol');
    } else {
      setResultadoCombustivel('Gasolina');
    }
    setMostrarResultado(true);
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Álcool ou gasolina</Text>
      <Image source={require('../assets/Posto_de_gasolina.png')} 
      style={styles.image}
      />

      <View style={styles.rowContainer}>
        <Text style={styles.text}>Preço do Etanol(R$): </Text>
        <TextInput
          style={styles.input_Etanol}
          value={alcool}
          onChangeText={setAlcool}
          keyboardType="numeric"
        />
      </View>

      <View style={styles.rowContainer}>
        <Text style={styles.text}>Preço da Gasolina(R$): </Text>
        <TextInput
          style={styles.input_Gasolina}
          value={gasolina}
          onChangeText={setGasolina}
          keyboardType="numeric"
        />
      </View>

      <TouchableOpacity style={styles.button} onPress={verificarVantagem}>
        <Text style={styles.buttonText}>Verificar vantagem</Text>
      </TouchableOpacity>

      {mostrarResultado && (
        <CalculoCombustivel combustivel={resultadoCombustivel} porcentagem={porcentagem} />
      )}

      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#D37B00',
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#fff',    
  },
  image: {
    width: 321,
    height: 213,
    marginTop: 20,
  },
  rowContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 15,
  },
  text: {
    fontSize: 18,
    color: '#fff',
    marginTop: 10,
  },
  input_Etanol: {
    height: 30,
    width: 110,
    borderColor: '#fff',
    borderWidth: 1,
    borderRadius: 5,
    paddingHorizontal: 10,
    marginTop: 10,
    color: '#fff',
  },
  input_Gasolina: {
    height: 30,
    width: 95,
    borderColor: '#fff',
    borderWidth: 1,
    borderRadius: 5,
    paddingHorizontal: 10,
    marginTop: 10,
    color: '#fff',
  },
  button: {
    backgroundColor: '#EC0105',
    paddingVertical: 10,
    paddingHorizontal: 20,
    height: 40,
    width: 222,
    borderRadius: 5,
    marginTop: 20,
    borderColor: '#000000',
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  buttonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
});
