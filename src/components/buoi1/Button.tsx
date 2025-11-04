import React, { useState, useRef } from 'react';
import { View, Text, TextInput, Button, StyleSheet } from 'react-native';
import { RadioButton } from 'react-native-paper';

export default function App() {
  const [a, setA] = useState('');
  const [b, setB] = useState('');
  const [operation, setOperation] = useState('add');
  const [result, setResult] = useState('');
  const [focusedInput, setFocusedInput] = useState<'a' | 'b' | null>(null);
  const [errorInput, setErrorInput] = useState<'a' | 'b' | null>(null);

  const inputBRef = useRef<TextInput>(null);

  const calculate = () => {
    const numA = parseFloat(a);
    const numB = parseFloat(b);

    if (a.trim() === '' || isNaN(numA)) {
      setErrorInput('a');
      setResult('⚠️ Số A không hợp lệ.');
      return;
    }

    if (b.trim() === '' || isNaN(numB)) {
      setErrorInput('b');
      setResult('⚠️ Số B không hợp lệ.');
      return;
    }

    setErrorInput(null);

    let res = '';
    switch (operation) {
      case 'add':
        res = `➕ Kết quả: ${numA + numB}`;
        break;
      case 'subtract':
        res = `➖ Kết quả: ${numA - numB}`;
        break;
      case 'multiply':
        res = `✖️ Kết quả: ${numA * numB}`;
        break;
      case 'divide':
        res = numB !== 0 ? `➗ Kết quả: ${(numA / numB).toFixed(2)}` : '❌ Không thể chia cho 0';
        break;
      case 'compare':
        res =
          numA > numB
            ? `🔹 Số ${numA} lớn hơn số ${numB}`
            : numA < numB
            ? `🔹 Số ${numB} lớn hơn số ${numA}`
            : `🔹 Hai số ${numA} và ${numB} bằng nhau`;
        break;
      default:
        res = 'Vui lòng chọn phép toán.';
    }

    setResult(res);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>📘 Máy tính với Radio Buttons</Text>

      <TextInput
        style={[
          styles.input,
          focusedInput === 'a' && styles.inputFocused,
          errorInput === 'a' && styles.inputError,
        ]}
        placeholder="Nhập số A"
        keyboardType="numeric"
        value={a}
        returnKeyType="next"
        onFocus={() => {
          setFocusedInput('a');
          setErrorInput(null);
        }}
        onBlur={() => setFocusedInput(null)}
        onChangeText={setA}
        onSubmitEditing={() => inputBRef.current?.focus()} // Enter → sang ô B
      />

      <TextInput
        ref={inputBRef}
        style={[
          styles.input,
          focusedInput === 'b' && styles.inputFocused,
          errorInput === 'b' && styles.inputError,
        ]}
        placeholder="Nhập số B"
        keyboardType="numeric"
        value={b}
        returnKeyType="done"
        onFocus={() => {
          setFocusedInput('b');
          setErrorInput(null);
        }}
        onBlur={() => setFocusedInput(null)}
        onChangeText={setB}
        onSubmitEditing={calculate} // Enter → tính toán luôn
      />

      <Text style={styles.label}>Chọn phép toán:</Text>

      <View style={styles.radioContainer}>
        <View style={styles.radioColumn}>
          <View style={styles.radioRow}>
            <RadioButton
              value="add"
              status={operation === 'add' ? 'checked' : 'unchecked'}
              onPress={() => setOperation('add')}
            />
            <Text>Cộng</Text>
          </View>
          <View style={styles.radioRow}>
            <RadioButton
              value="subtract"
              status={operation === 'subtract' ? 'checked' : 'unchecked'}
              onPress={() => setOperation('subtract')}
            />
            <Text>Trừ</Text>
          </View>
        </View>

        <View style={styles.radioColumn}>
          <View style={styles.radioRow}>
            <RadioButton
              value="multiply"
              status={operation === 'multiply' ? 'checked' : 'unchecked'}
              onPress={() => setOperation('multiply')}
            />
            <Text>Nhân</Text>
          </View>
          <View style={styles.radioRow}>
            <RadioButton
              value="divide"
              status={operation === 'divide' ? 'checked' : 'unchecked'}
              onPress={() => setOperation('divide')}
            />
            <Text>Chia</Text>
          </View>
        </View>
      </View>

      <View style={styles.radioRow}>
        <RadioButton
          value="compare"
          status={operation === 'compare' ? 'checked' : 'unchecked'}
          onPress={() => setOperation('compare')}
        />
        <Text>So sánh</Text>
      </View>

      <Button title="Tính" onPress={calculate} color="#007BFF" />
      <Text style={styles.result}>{result}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    marginTop: 40,
    backgroundColor: '#fff',
  },
  title: {
    fontSize: 20,
    fontWeight: '700',
    marginBottom: 20,
    textAlign: 'center',
    color: '#007BFF',
  },
  input: {
    borderWidth: 1,
    borderColor: '#aaa',
    borderRadius: 8,
    padding: 10,
    marginBottom: 10,
  },
  inputFocused: {
    borderColor: '#007BFF',
    shadowColor: '#007BFF',
    shadowOpacity: 0.4,
    shadowRadius: 4,
  },
  inputError: {
    borderColor: 'red',
    shadowColor: 'red',
    shadowOpacity: 0.4,
    shadowRadius: 4,
  },
  label: {
    marginVertical: 10,
    fontWeight: '600',
  },
  radioContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 10,
  },
  radioColumn: {
    flex: 1,
    alignItems: 'flex-start',
  },
  radioRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 3,
  },
  result: {
    marginTop: 20,
    fontSize: 16,
    fontWeight: '500',
    textAlign: 'center',
    color: '#333',
  },
});
