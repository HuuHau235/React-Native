import React, { useState, useRef, useEffect } from 'react';
import { View, Text, TextInput, Button, StyleSheet } from 'react-native';

export default function App() {
  const [a, setA] = useState('');
  const [b, setB] = useState('');
  const [result, setResult] = useState('');
  const [errorInput, setErrorInput] = useState<'a' | 'b' | null>(null);
  const [focusedInput, setFocusedInput] = useState<'a' | 'b' | null>(null);

  const inputARef = useRef<TextInput>(null);
  const inputBRef = useRef<TextInput>(null);

  useEffect(() => {
    inputARef.current?.focus();
  }, []);

  const solveEquation = () => {
    const aNum = parseFloat(a);
    const bNum = parseFloat(b);

    if (isNaN(aNum) || a.trim() === '') {
      setErrorInput('a');
      setResult('⚠️ Vui lòng nhập hệ số a hợp lệ!');
      inputARef.current?.focus();
      return;
    }

    if (isNaN(bNum) || b.trim() === '') {
      setErrorInput('b');
      setResult('⚠️ Vui lòng nhập hệ số b hợp lệ!');
      inputBRef.current?.focus();
      return;
    }

    setErrorInput(null);

    if (aNum === 0 && bNum === 0) {
      setResult('♾️ Phương trình có vô số nghiệm.');
    } else if (aNum === 0 && bNum !== 0) {
      setResult('❌ Phương trình vô nghiệm.');
    } else {
      const x = -bNum / aNum;
      setResult(`✅ Nghiệm của phương trình là: x = ${x}`);
    }

    inputARef.current?.focus();
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>🧮 Giải phương trình bậc nhất</Text>

      <TextInput
        ref={inputARef}
        style={[
          styles.input,
          focusedInput === 'a' && styles.inputFocused,
          errorInput === 'a' && styles.inputError,
        ]}
        placeholder="Nhập hệ số a"
        keyboardType="numeric"
        value={a}
        onChangeText={setA}
        returnKeyType="next"
        onFocus={() => {
          setFocusedInput('a');
          setErrorInput(null);
        }}
        onBlur={() => setFocusedInput(null)}
        onSubmitEditing={() => inputBRef.current?.focus()}
      />

      <TextInput
        ref={inputBRef}
        style={[
          styles.input,
          focusedInput === 'b' && styles.inputFocused,
          errorInput === 'b' && styles.inputError,
        ]}
        placeholder="Nhập hệ số b"
        keyboardType="numeric"
        value={b}
        onChangeText={setB}
        returnKeyType="done"
        onFocus={() => {
          setFocusedInput('b');
          setErrorInput(null);
        }}
        onBlur={() => setFocusedInput(null)}
        onSubmitEditing={solveEquation}
      />

      <View style={styles.button}>
        <Button title="Giải" onPress={solveEquation} color="#007BFF" />
      </View>

      {result ? <Text style={styles.result}>{result}</Text> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f2f2f2',
    padding: 20,
  },
  title: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 20,
    color: '#007BFF',
  },
  input: {
    width: '80%',
    borderWidth: 1,
    borderColor: '#999',
    borderRadius: 10,
    padding: 10,
    marginBottom: 10,
    backgroundColor: '#fff',
  },
  inputFocused: {
    borderColor: '#007BFF',
    shadowColor: '#007BFF',
    shadowOpacity: 0.3,
    shadowRadius: 4,
  },
  inputError: {
    borderColor: 'red',
    shadowColor: 'red',
    shadowOpacity: 0.4,
    shadowRadius: 4,
  },
  button: {
    width: '80%',
    marginTop: 10,
  },
  result: {
    fontSize: 18,
    color: '#333',
    marginTop: 20,
    textAlign: 'center',
  },
});
