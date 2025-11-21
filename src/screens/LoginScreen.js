import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, KeyboardAvoidingView, Platform } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function LoginScreen({ onLogin }) {
  const [name, setName] = useState('');

  const handleLogin = async () => {
    if (name.trim()) {
      await AsyncStorage.setItem('user', name);
      onLogin();
    }
  };

  return (
    <KeyboardAvoidingView 
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      style={styles.container}
    >
      <View style={styles.content}>
        <Text style={styles.title}>Clean Planner</Text>
        <Text style={styles.subtitle}>Organiza tu hogar</Text>
        
        <TextInput
          style={styles.input}
          placeholder="Ingresa tu nombre"
          value={name}
          onChangeText={setName}
          placeholderTextColor="#81D4FA"
        />
        
        <TouchableOpacity 
          style={styles.button}
          onPress={handleLogin}
        >
          <Text style={styles.buttonText}>Comenzar</Text>
        </TouchableOpacity>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#B3E5FC' },
  content: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 20 },
  emoji: { fontSize: 80, marginBottom: 20 },
  title: { fontSize: 36, fontWeight: 'bold', color: '#01579B', marginBottom: 10 },
  subtitle: { fontSize: 18, color: '#0277BD', marginBottom: 40 },
  input: { width: '100%', backgroundColor: '#E1F5FE', padding: 15, borderRadius: 10, fontSize: 16, color: '#01579B', marginBottom: 20, borderWidth: 2, borderColor: '#81D4FA' },
  button: { backgroundColor: '#0288D1', paddingVertical: 15, paddingHorizontal: 60, borderRadius: 25, elevation: 3, shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.25, shadowRadius: 3.84 },
  buttonText: { color: '#FFFFFF', fontSize: 18, fontWeight: 'bold' },
});
