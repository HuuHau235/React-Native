import {StyleSheet, Text, TextInput, TouchableOpacity, View} from 'react-native';
import React from 'react';

const BmiCalculator = () => {
  const [weight, setWeight] = React.useState('');
  const [height, setHeight] = React.useState('');
  const [result, setResult] = React.useState<string | null>(null);
  const [bmi, setBmi] = React.useState<{type: string, color: string} | null>(null);
  const [message, setMessage] = React.useState<string | null>('');
  const handleCalculateBmi = () => {
    const w = parseFloat(weight);
    const h = parseFloat(height) / 100;
    if (isNaN(w) || isNaN(h) || h <= 0) {
      setResult('Vui lòng nhập cân nặng và chiều cao hợp lệ');
      return;
    }
    const bmi = w / (h * h);
    setResult(`Chỉ số BMI của bạn là ${bmi.toFixed(2)}`);
    if (bmi < 18.5) {
      setBmi({type:'Underweight', color: 'blue'})
      setMessage('Bạn có thể cần tăng cân: tăng khẩu phần calo lành mạnh, tập luyện tăng cơ, gặp chuyên gia dinh dưỡng nếu cần.');
    } else if (bmi <= 24.9) {
      setBmi({type:'Normal weight', color: 'green'})
      setMessage('Chúc mừng! Bạn đang ở khoảng cân lý tưởng. Giữ chế độ ăn cân bằng và thói quen tập luyện đều đặn.');
    } else if (bmi <= 29.9) {
      setBmi({type:"Overweight", color: "orange"})
      setMessage('Bạn đang thừa cân: cân nhắc giảm calo, tăng hoạt động thể chất, và theo dõi cân nặng định kỳ.' );
    } else {
      setBmi({type:"Obesity", color: "red"})
      setMessage('Béo phì: hãy liên hệ chuyên gia y tế hoặc dinh dưỡng để có kế hoạch an toàn và hiệu quả.' );
    }
  };
return (
  <View style={styles.container}>
    <Text style={styles.title}>🧮 Tính chỉ số BMI</Text>

    <View style={styles.card}>
      <TextInput
        placeholder="Nhập cân nặng (kg)"
        keyboardType="numeric"
        style={styles.input}
        value={weight}
        onChangeText={text => setWeight(text)}
      />
      <TextInput
        placeholder="Nhập chiều cao (cm)"
        keyboardType="numeric"
        style={styles.input}
        value={height}
        onChangeText={text => setHeight(text)}
      />

      <TouchableOpacity style={styles.button} onPress={handleCalculateBmi}>
        <Text style={styles.buttonText}>TÍNH TOÁN</Text>
      </TouchableOpacity>

      {result !== null && <Text style={styles.result}>{result}</Text>}

      {bmi && (
        <Text style={[styles.bmiType, {color: bmi.color}]}>
          Phân loại: {bmi.type}
        </Text>
      )}

      {message !== null && <Text style={styles.message}>{message}</Text>}
    </View>
  </View>
);

};

export default BmiCalculator;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f0f4f8',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 20,
  },
  title: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#2c3e50',
    marginBottom: 20,
  },
card: {
    backgroundColor: '#fff',
    width: '90%',
    borderRadius: 20,
    paddingVertical: 30,
    paddingHorizontal: 20,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 4},
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 5,
  },
  input: {
    width: '100%',
    height: 50,
    backgroundColor: '#f9f9f9',
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#ddd',
    paddingHorizontal: 15,
    marginVertical: 10,
    fontSize: 16,
  },
  button: {
    backgroundColor: '#007bff',
    paddingVertical: 15,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 15,
    width: '100%',
    shadowColor: '#007bff',
    shadowOffset: {width: 0, height: 4},
    shadowOpacity: 0.3,
    shadowRadius: 5,
    elevation: 4,
  },
  buttonText: {
    color: '#fff',
    fontSize: 17,
    fontWeight: 'bold',
  },
  result: {
    marginTop: 20,
    fontSize: 18,
    fontWeight: '600',
    color: '#2c3e50',
    textAlign: 'center',
  },
  bmiType: {
    marginTop: 10,
    fontSize: 18,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  message: {
    marginTop: 15,
    fontSize: 15,
    color: '#555',
    textAlign: 'center',
    lineHeight: 22,
    paddingHorizontal: 10,
  },
});