import React, { useState } from 'react';
import { View, Text, Button, StyleSheet } from 'react-native';
import { RadioButton, TextInput } from 'react-native-paper';

export default function ButtonTest() {
    const [a, setA] = useState('');
    const [b, setB] = useState('');
    const [operation, setOperation] = useState('add');
    const [result, setResult] = useState('');
    const [focusedInput, setFocusedInput] = useState<'a' | 'b' | null>(null);
    const [errorInput, setErrorInput] = useState<'a' | 'b' | null>(null);

    const inputRef = useRef<TextInput>(null);

    const calculate = () => {
        const numA = parseFloat(a);
        const numB = parseFloat(b);

        if (a.trim() === '' || isNaN(numA)){
            setErrorInput('a');
            setResult('⚠️ Số A không hợp lệ.');
            return;
        }

        if (b.trim() === '' || isNaN(numB)){
            setErrorInput('b');
            setResult('⚠️ Số B không hợp lệ.');
            return;
        }

        setErrorInput(null);

        let res ='';
        switch (operation){
            case 'add':
                res = `result: ${numA + numB}`;
                break;
            case 'subtract':
                res = `result: ${numA - numB}`;
                break;
            case 'multiply': 
                res = `result ${numA * numB}`;
                break;
            case 'divide':
                res = numB !== 0 ? `result: ${numA / numB}` : 'khong chia cho 0';
                break;
            case 'compare':
                res = 
                numA > numB
                ? `so${numA} lon hon so ${numB}`
                : numA <numB
                ? `so ${numB} lon hon so ${numA}`
                : `hai so ${numA} va ${numB} bang nhau`;
                break;
            default:
                res = 'vui long chon phep toan';
        }
        setResult(res);
    };

    return (
        <View style={styles.container}>
            <Text style={styles.title}>May tinh voi radio button</Text>

            <TextInput
                style={[
                    styles.input,
                    focusedInput === 'a' && styles.inputFocused,
                    errorInput === 'a' && styles.inputError,
                ]}
                placeholder="Nhap so a"
                keyboardType="numeric"
                value={a}
                returnKeyType="next"
                onFocus={() => {
                    setFocusedInput('a');
                    setErrorInput(null);
                }}
                onBlur={() => setFocusedInput(null)}
                onChangeText={setA}
                onSubmitEditing={() => inputBRef.current?.focus()}
            />

            <TextInput 
                ref={inputBRef}
                style={[
                    styles.input,
                    focusedInput === 'b' && styles.inputFocused,
                    errorInput === 'b' && styles.inputError,
                ]}
                placeholder="nhap so b"
                keyboardType="numeric"
                value={a}
                returnKeyType="next"
                onFocus={() => {
                    setFocusedInput('b');
                    setErrorInput(null);
                }}
                onBlur={() => setFocusedInput(null)}
                onChangeTexxt={setB}
                onSubmitEditing={() => inputBRef.current?.focus()}
                />
            <Text style={StyleSheet.label}>Chon phep tinh di</Text>

            <View style={styles.radioContainer}>
                <View style={styles.radioColumn}>
                    <View style={styles.radioRow}>
                        <RadioButton
                        value="add"
                        status={operation === 'add' ? 'checked' : 'unchecked'}
                        onPress={() => setOperation('add')}
                        />
                        <Text>Cong</Text>
                    </View>
                    <View style={styles.radioRow}>
                        <RadioButton 
                        value="subtract"
                        status={operation === 'subtract' ? 'checked' : 'unchecked'}
                        onPress={() => setOperation('subtract')}
                        />
                    </View>
                    <View style={styles.radioRow}>
                        <RadioButton
                        value="multiply"
                        status={operation === 'multiply' ? 'checked' : 'unchecked'}
                        onPress={() => setOperation('multiply')}
                        />
                        <Text>Nhan</Text>
                    </View>
                    <View style={styles.radioRow}>
                        <RadioButton
                        value="devide"
                        status={operation === 'devide' ? 'checked' : 'unchecked'}
                        onPress={() => setOperation('devide')}
                        />
                        <Text>chia</Text>
                    </View>
                </View>
            </View>
            
            <View style={styles.radioRow}>
                <RadioButton 
                value="compare"
                status={operation === 'compare' ? 'checked' : 'unchecked'}
                onPress={() => setOperation('compare')}
                />
                <Text>So sanh</Text>
            </View>
            </View>
    )