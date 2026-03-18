import React, { useState } from 'react';
import { 
  StyleSheet, 
  Text, 
  View, 
  TextInput, 
  TouchableOpacity, 
  Alert,
  ActivityIndicator,
  Platform 
} from 'react-native';
import { Picker } from '@react-native-picker/picker';

export default function FormEndereco() {
  const [cep, setCep] = useState('');
  const [carregando, setCarregando] = useState(false);
  
  // Estado único para o formulário
  const [dados, setDados] = useState({
    logradouro: '',
    bairro: '',
    localidade: '',
    uf: 'SP', 
    numero: '',
    complemento: ''
  });

  // Lista de estados brasileiros para o Select
  const estados = [
    { label: 'AC', value: 'AC' }, { label: 'AL', value: 'AL' }, { label: 'AP', value: 'AP' },
    { label: 'AM', value: 'AM' }, { label: 'BA', value: 'BA' }, { label: 'CE', value: 'CE' },
    { label: 'DF', value: 'DF' }, { label: 'ES', value: 'ES' }, { label: 'GO', value: 'GO' },
    { label: 'MA', value: 'MA' }, { label: 'MT', value: 'MT' }, { label: 'MS', value: 'MS' },
    { label: 'MG', value: 'MG' }, { label: 'PA', value: 'PA' }, { label: 'PB', value: 'PB' },
    { label: 'PR', value: 'PR' }, { label: 'PE', value: 'PE' }, { label: 'PI', value: 'PI' },
    { label: 'RJ', value: 'RJ' }, { label: 'RN', value: 'RN' }, { label: 'RS', value: 'RS' },
    { label: 'RO', value: 'RO' }, { label: 'RR', value: 'RR' }, { label: 'SC', value: 'SC' },
    { label: 'SP', value: 'SP' }, { label: 'SE', value: 'SE' }, { label: 'TO', value: 'TO' },
  ];

  const buscarCep = () => {
    if (cep.length !== 8) {
      Alert.alert('Atenção', 'Digite um CEP válido com 8 números.');
      return;
    }

    setCarregando(true);

    fetch(`https://viacep.com.br/ws/${cep}/json/`)
      .then(response => response.json())
      .then(obj => {
        if (obj.erro) {
          Alert.alert('Erro', 'CEP não encontrado.');
        } else {
          // Atualiza os campos e o Select automaticamente
          setDados({
            ...dados,
            logradouro: obj.logradouro || '',
            bairro: obj.bairro || '',
            localidade: obj.localidade || '',
            uf: obj.uf || 'SP', 
          });
        }
      })
      .catch(() => Alert.alert('Erro', 'Falha ao conectar com o serviço de CEP.'))
      .finally(() => setCarregando(false));
  };

  const handleCadastrar = () => {
    // Aqui você pode adicionar lógica de validação no futuro
    Alert.alert('Sucesso', `Cadastro realizado para: ${dados.logradouro}, ${dados.numero}`);
  };

  return (
    <View style={styles.formContainer}>
      <Text style={styles.title}>Cadastro de Endereço</Text>

      {/* Seção de Busca */}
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

      {/* Campos de Texto Editáveis */}
      <Text style={styles.label}>Rua:</Text>
      <TextInput 
        style={styles.input} 
        value={dados.logradouro} 
        onChangeText={(t) => setDados({...dados, logradouro: t})} 
      />

      <Text style={styles.label}>Bairro:</Text>
      <TextInput 
        style={styles.input} 
        value={dados.bairro} 
        onChangeText={(t) => setDados({...dados, bairro: t})} 
      />

      <View style={styles.row}>
        <View style={{ flex: 2, marginRight: 10 }}>
          <Text style={styles.label}>Cidade:</Text>
          <TextInput 
            style={styles.input} 
            value={dados.localidade} 
            onChangeText={(t) => setDados({...dados, localidade: t})} 
          />
        </View>

        <View style={{ flex: 1.2 }}>
          <Text style={styles.label}>UF:</Text>
          <View style={styles.pickerWrapper}>
            <Picker
              selectedValue={dados.uf}
              onValueChange={(itemValue) => setDados({...dados, uf: itemValue})}
              style={styles.picker}
              mode="dropdown" // Android: abre como menu suspenso
            >
              {estados.map((est) => (
                <Picker.Item key={est.value} label={est.label} value={est.value} />
              ))}
            </Picker>
          </View>
        </View>
      </View>

      <Text style={styles.label}>Número:</Text>
      <TextInput 
        style={styles.input} 
        placeholder="Ex: 123"
        value={dados.numero} 
        onChangeText={(t) => setDados({...dados, numero: t})} 
        keyboardType="numeric"
      />

      <Text style={styles.label}>Complemento:</Text>
      <TextInput 
        style={styles.input} 
        placeholder="Apto / Bloco"
        value={dados.complemento} 
        onChangeText={(t) => setDados({...dados, complemento: t})} 
      />

      {/* Botão de Ação */}
      <TouchableOpacity style={styles.buttonRegister} onPress={handleCadastrar}>
        <Text style={styles.buttonText}>CADASTRAR</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  formContainer: { 
    padding: 20, 
    backgroundColor: '#f5f5f5' 
  },
  title: { 
    fontSize: 22, 
    fontWeight: 'bold', 
    marginBottom: 20, 
    textAlign: 'center', 
    color: '#333' 
  },
  searchContainer: { 
    flexDirection: 'row', 
    marginBottom: 20 
  },
  inputSearch: { 
    flex: 1, 
    backgroundColor: '#fff', 
    padding: 12, 
    borderRadius: 8, 
    borderWidth: 1, 
    borderColor: '#ddd',
    fontSize: 16
  },
  buttonSearch: { 
    backgroundColor: '#007AFF', 
    paddingHorizontal: 20, 
    borderRadius: 8, 
    marginLeft: 10, 
    justifyContent: 'center',
    minWidth: 90
  },
  label: { 
    fontSize: 14, 
    marginBottom: 5, 
    color: '#666', 
    fontWeight: 'bold' 
  },
  input: { 
    backgroundColor: '#fff', 
    padding: 12, 
    borderRadius: 8, 
    marginBottom: 15, 
    borderWidth: 1, 
    borderColor: '#ddd',
    fontSize: 16,
    color: '#333'
  },
  row: { 
    flexDirection: 'row',
    alignItems: 'flex-start'
  },
  pickerWrapper: {
    backgroundColor: '#fff',
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#ddd',
    height: 52, // Mesma altura aproximada dos inputs
    justifyContent: 'center',
    marginBottom: 15,
  },
  picker: {
    width: '100%',
    ...Platform.select({
      android: {
        color: '#333',
      },
    }),
  },
  buttonRegister: { 
    backgroundColor: '#28a745', 
    padding: 16, 
    borderRadius: 8, 
    marginTop: 10, 
    alignItems: 'center',
    elevation: 2, // Sombra no Android
    shadowColor: '#000', // Sombra no iOS
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 2,
  },
  buttonText: { 
    color: '#fff', 
    fontWeight: 'bold', 
    fontSize: 16 
  }
});