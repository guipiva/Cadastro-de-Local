import React, { useState } from 'react';
import { StyleSheet, Text, View, TextInput, TouchableOpacity, Alert,ActivityIndicator } from 'react-native';

export default function FormEndereco() {
  const [cep, setCep] = useState('');
  const [carregando, setCarregando] = useState(false); 
  const [dados, setDados] = useState({
    logradouro: '',
    bairro: '',
    localidade: '',
    uf: '',
    numero: '',
    complemento: ''
  });

  const buscarCep = () => {
    if (cep.length !== 8) {
      Alert.alert('Erro', 'O CEP deve conter 8 dígitos.');
      return;
    }

    setCarregando(true); 

    fetch(`https://viacep.com.br/ws/${cep}/json/`)
      .then(response => response.json())
      .then(obj => {
        if (obj.erro) {
          Alert.alert('Erro', 'CEP não encontrado.');
        } else {
          setDados({
            ...dados,
            logradouro: obj.logradouro || '',
            bairro: obj.bairro || '',
            localidade: obj.localidade || '',
            uf: obj.uf || '',
          });
        }
      })
      .catch(() => Alert.alert('Erro', 'Ocorreu um erro ao buscar o CEP.'))
      .finally(() => setCarregando(false)); 
  };

  return (
    <View style={styles.formContainer}>
      <Text style={styles.title}>Cadastro de Endereço</Text>

      <View style={styles.searchContainer}>
        <TextInput
          style={styles.inputSearch}
          placeholder="CEP (ex: 01001000)"
          value={cep}
          onChangeText={setCep}
          keyboardType="numeric"
          maxLength={8}
          editable={!carregando} 
        />
        
        {}
        <TouchableOpacity 
          style={[styles.buttonSearch, carregando && { opacity: 0.7 }]} 
          onPress={buscarCep}
          disabled={carregando}
        >
          {carregando ? (
            <ActivityIndicator color="#fff" />
          ) : (
            <Text style={styles.buttonText}>Buscar</Text>
          )}
        </TouchableOpacity>
      </View>

      <Text style={styles.label}>Rua:</Text>
      <TextInput
        style={styles.input}
        value={dados.logradouro}
        onChangeText={(txt) => setDados({...dados, logradouro: txt})}
      />

      <Text style={styles.label}>Bairro:</Text>
      <TextInput
        style={styles.input}
        value={dados.bairro}
        onChangeText={(txt) => setDados({...dados, bairro: txt})}
      />

      <View style={styles.row}>
        <View style={{ flex: 2, marginRight: 10 }}>
          <Text style={styles.label}>Cidade:</Text>
          <TextInput
            style={styles.input}
            value={dados.localidade}
            onChangeText={(txt) => setDados({...dados, localidade: txt})}
          />
        </View>
        <View style={{ flex: 1 }}>
          <Text style={styles.label}>UF:</Text>
          <TextInput
            style={styles.input}
            value={dados.uf}
            onChangeText={(txt) => setDados({...dados, uf: txt})}
          />
        </View>
      </View>

      <Text style={styles.label}>Número:</Text>
      <TextInput
        style={styles.input}
        placeholder="Ex: 123"
        value={dados.numero}
        onChangeText={(txt) => setDados({...dados, numero: txt})}
        keyboardType="numeric"
      />

      <Text style={styles.label}>Complemento:</Text>
      <TextInput
        style={styles.input}
        placeholder="Apto, Bloco, etc."
        value={dados.complemento}
        onChangeText={(txt) => setDados({...dados, complemento: txt})}
      />

      <TouchableOpacity 
        style={styles.buttonRegister} 
        onPress={() => Alert.alert('Sucesso', 'Botão clicado!')}
      >
        <Text style={styles.buttonText}>Cadastrar</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  formContainer: { padding: 20 },
  title: { fontSize: 22, fontWeight: 'bold', marginBottom: 20, textAlign: 'center', color: '#333' },
  searchContainer: { flexDirection: 'row', marginBottom: 20 },
  inputSearch: { flex: 1, backgroundColor: '#fff', padding: 10, borderRadius: 8, borderWidth: 1, borderColor: '#ccc' },
  buttonSearch: { 
    backgroundColor: '#007AFF', 
    paddingHorizontal: 20, 
    borderRadius: 8, 
    marginLeft: 10, 
    justifyContent: 'center',
    minWidth: 80 
  },
  label: { fontSize: 14, marginBottom: 4, color: '#555', fontWeight: 'bold' },
  input: { backgroundColor: '#fff', padding: 10, borderRadius: 8, marginBottom: 12, borderWidth: 1, borderColor: '#ccc' },
  row: { flexDirection: 'row' },
  buttonRegister: { backgroundColor: '#28a745', padding: 15, borderRadius: 8, marginTop: 10, alignItems: 'center' },
  buttonText: { color: '#fff', fontWeight: 'bold', fontSize: 16 }
});