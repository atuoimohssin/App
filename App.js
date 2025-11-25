import React, { useState } from 'react';
import { 
  StyleSheet, 
  Text, 
  View, 
  TextInput, 
  TouchableOpacity, 
  ScrollView, 
  Keyboard, 
  TouchableWithoutFeedback,
  SafeAreaView,
  StatusBar,
  Alert
} from 'react-native';

export default function App() {
  const [gender, setGender] = useState('male');
  const [weight, setWeight] = useState('');
  const [height, setHeight] = useState('');
  const [age, setAge] = useState('');
  const [activity, setActivity] = useState(1.2);
  const [result, setResult] = useState(null);

  // Activity Levels Data
  const activityLevels = [
    { label: 'Sedentary (Little or no exercise)', value: 1.2 },
    { label: 'Lightly active (1-3 days/week)', value: 1.375 },
    { label: 'Moderately active (3-5 days/week)', value: 1.55 },
    { label: 'Very active (6-7 days/week)', value: 1.725 },
  ];

  const calculateCalories = () => {
    if (!weight || !height || !age) {
      Alert.alert('Missing Input', 'Please fill in all fields (Weight, Height, Age).');
      return;
    }

    const w = parseFloat(weight);
    const h = parseFloat(height);
    const a = parseFloat(age);

    // Mifflin-St Jeor Equation
    let bmr = (10 * w) + (6.25 * h) - (5 * a);

    if (gender === 'male') {
      bmr = bmr + 5;
    } else {
      bmr = bmr - 161;
    }

    const tdee = Math.round(bmr * activity);

    setResult({
      maintenance: tdee,
      lose: tdee - 500,
      gain: tdee + 500
    });
    
    Keyboard.dismiss();
  };

  const resetCalc = () => {
    setWeight('');
    setHeight('');
    setAge('');
    setResult(null);
  };

  return (
    <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
      <SafeAreaView style={styles.container}>
        <StatusBar barStyle="dark-content" />
        <ScrollView contentContainerStyle={styles.scrollContainer}>
          
          <Text style={styles.headerTitle}>Calorie Calculator</Text>
          <Text style={styles.subHeader}>Mifflin-St Jeor Equation</Text>

          {/* Gender Selection */}
          <View style={styles.inputGroup}>
            <Text style={styles.label}>Gender</Text>
            <View style={styles.genderContainer}>
              <TouchableOpacity 
                style={[styles.genderBtn, gender === 'male' && styles.genderBtnSelected]} 
                onPress={() => setGender('male')}
              >
                <Text style={[styles.genderText, gender === 'male' && styles.genderTextSelected]}>Male</Text>
              </TouchableOpacity>
              <TouchableOpacity 
                style={[styles.genderBtn, gender === 'female' && styles.genderBtnSelected]} 
                onPress={() => setGender('female')}
              >
                <Text style={[styles.genderText, gender === 'female' && styles.genderTextSelected]}>Female</Text>
              </TouchableOpacity>
            </View>
          </View>

          {/* Numeric Inputs */}
          <View style={styles.row}>
            <View style={styles.halfInput}>
              <Text style={styles.label}>Weight (kg)</Text>
              <TextInput
                style={styles.input}
                keyboardType="numeric"
                placeholder="70"
                value={weight}
                onChangeText={setWeight}
                maxLength={3}
              />
            </View>
            <View style={styles.halfInput}>
              <Text style={styles.label}>Height (cm)</Text>
              <TextInput
                style={styles.input}
                keyboardType="numeric"
                placeholder="175"
                value={height}
                onChangeText={setHeight}
                maxLength={3}
              />
            </View>
          </View>

          <View style={styles.inputGroup}>
            <Text style={styles.label}>Age</Text>
            <TextInput
              style={styles.input}
              keyboardType="numeric"
              placeholder="25"
              value={age}
              onChangeText={setAge}
              maxLength={3}
            />
          </View>

          {/* Activity Level Selection */}
          <View style={styles.inputGroup}>
            <Text style={styles.label}>Activity Level</Text>
            {activityLevels.map((level) => (
              <TouchableOpacity
                key={level.value}
                style={[styles.activityBtn, activity === level.value && styles.activityBtnSelected]}
                onPress={() => setActivity(level.value)}
              >
                <Text style={[styles.activityText, activity === level.value && styles.activityTextSelected]}>
                  {level.label}
                </Text>
              </TouchableOpacity>
            ))}
          </View>

          {/* Action Buttons */}
          <View style={styles.buttonRow}>
            <TouchableOpacity style={styles.resetButton} onPress={resetCalc}>
              <Text style={styles.resetButtonText}>Reset</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.calcButton} onPress={calculateCalories}>
              <Text style={styles.calcButtonText}>Calculate</Text>
            </TouchableOpacity>
          </View>

          {/* Results Section */}
          {result && (
            <View style={styles.resultContainer}>
              <Text style={styles.resultHeader}>Daily Calorie Needs</Text>
              
              <View style={styles.resultCard}>
                <Text style={styles.resultLabel}>To Maintain Weight</Text>
                <Text style={styles.resultValue}>{result.maintenance} kcal</Text>
              </View>

              <View style={[styles.resultCard, styles.cardGreen]}>
                <Text style={styles.resultLabel}>To Lose 0.5kg/week</Text>
                <Text style={styles.resultValue}>{result.lose} kcal</Text>
              </View>

              <View style={[styles.resultCard, styles.cardBlue]}>
                <Text style={styles.resultLabel}>To Gain 0.5kg/week</Text>
                <Text style={styles.resultValue}>{result.gain} kcal</Text>
              </View>
            </View>
          )}

        </ScrollView>
      </SafeAreaView>
    </TouchableWithoutFeedback>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f4f6f8',
  },
  scrollContainer: {
    padding: 20,
    paddingBottom: 50,
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#333',
    textAlign: 'center',
    marginTop: 10,
  },
  subHeader: {
    fontSize: 14,
    color: '#666',
    textAlign: 'center',
    marginBottom: 20,
  },
  inputGroup: {
    marginBottom: 15,
  },
  label: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    marginBottom: 8,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 15,
  },
  halfInput: {
    width: '48%',
  },
  input: {
    backgroundColor: '#fff',
    padding: 15,
    borderRadius: 10,
    fontSize: 16,
    borderWidth: 1,
    borderColor: '#ddd',
  },
  genderContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  genderBtn: {
    flex: 1,
    backgroundColor: '#fff',
    padding: 15,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#ddd',
    alignItems: 'center',
    marginHorizontal: 5,
  },
  genderBtnSelected: {
    backgroundColor: '#007AFF',
    borderColor: '#007AFF',
  },
  genderText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
  },
  genderTextSelected: {
    color: '#fff',
  },
  activityBtn: {
    backgroundColor: '#fff',
    padding: 15,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#ddd',
    marginBottom: 10,
  },
  activityBtnSelected: {
    backgroundColor: '#e1f0ff',
    borderColor: '#007AFF',
    borderWidth: 1.5,
  },
  activityText: {
    fontSize: 14,
    color: '#333',
  },
  activityTextSelected: {
    color: '#007AFF',
    fontWeight: 'bold',
  },
  buttonRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 10,
  },
  resetButton: {
    flex: 1,
    backgroundColor: '#ff3b30',
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
    marginRight: 10,
  },
  calcButton: {
    flex: 2,
    backgroundColor: '#007AFF',
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
  },
  resetButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  calcButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  resultContainer: {
    marginTop: 30,
    backgroundColor: '#fff',
    padding: 20,
    borderRadius: 15,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 5,
    elevation: 3,
  },
  resultHeader: {
    fontSize: 20,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 15,
    color: '#333',
  },
  resultCard: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 15,
    backgroundColor: '#f8f9fa',
    borderRadius: 10,
    marginBottom: 10,
    borderLeftWidth: 5,
    borderLeftColor: '#6c757d',
  },
  cardGreen: {
    borderLeftColor: '#28a745',
    backgroundColor: '#e8f5e9',
  },
  cardBlue: {
    borderLeftColor: '#007AFF',
    backgroundColor: '#e1f0ff',
  },
  resultLabel: {
    fontSize: 15,
    color: '#555',
    fontWeight: '600',
  },
  resultValue: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
  },
});