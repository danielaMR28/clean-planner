import React, { useContext, useEffect, useState } from 'react';
import { View, Text, ScrollView, StyleSheet, TouchableOpacity } from 'react-native';
import { AppContext } from '../context/AppContext';
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function HomeScreen() {
  const { tasks, clothing, completeTask } = useContext(AppContext);
  const [userName, setUserName] = useState('');
  const [todayTasks, setTodayTasks] = useState([]);

  useEffect(() => {
    loadUserName();
    calculateTodayTasks();
  }, [tasks]);

  const loadUserName = async () => {
    const name = await AsyncStorage.getItem('user');
    setUserName(name || 'Usuario');
  };

  const calculateTodayTasks = () => {
    const today = new Date();
    const pending = tasks.filter(task => {
      if (!task.lastCompleted) return true;
      const lastDate = new Date(task.lastCompleted);
      const daysDiff = Math.floor((today - lastDate) / (1000 * 60 * 60 * 24));
      return daysDiff >= task.frequency;
    });
    setTodayTasks(pending);
  };

  const clothingNeedsWash = clothing.filter(item => item.usageCount >= item.washAfter);

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.greeting}>¡Hola, {userName}!</Text>
        <Text style={styles.date}>{new Date().toLocaleDateString('es-ES', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>Tareas Pendientes</Text>
        <Text style={styles.cardNumber}>{todayTasks.length}</Text>
        {todayTasks.slice(0, 3).map(task => (
          <TouchableOpacity 
            key={task.id} 
            style={styles.taskItem}
            onPress={() => completeTask(task.id)}
          >
            <Text style={styles.taskText}>• {task.name}</Text>
          </TouchableOpacity>
        ))}
      </View>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>Ropa por Lavar</Text>
        <Text style={styles.cardNumber}>{clothingNeedsWash.length}</Text>
        {clothingNeedsWash.slice(0, 3).map(item => (
          <View key={item.id} style={styles.taskItem}>
            <Text style={styles.taskText}>• {item.name} ({item.usageCount}/{item.washAfter} usos)</Text>
          </View>
        ))}
      </View>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>Consejo del Día</Text>
        <Text style={styles.tipText}>Mantén una rutina constante para que la limpieza sea más fácil</Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#E1F5FE' },
  header: { backgroundColor: '#B3E5FC', padding: 20, paddingTop: 10 },
  greeting: { fontSize: 24, fontWeight: 'bold', color: '#01579B' },
  date: { fontSize: 14, color: '#0277BD', marginTop: 5, textTransform: 'capitalize' },
  card: { backgroundColor: '#FFFFFF', margin: 15, padding: 20, borderRadius: 15, elevation: 2, shadowColor: '#000', shadowOffset: { width: 0, height: 1 }, shadowOpacity: 0.2, shadowRadius: 2 },
  cardTitle: { fontSize: 18, fontWeight: 'bold', color: '#0288D1', marginBottom: 10 },
  cardNumber: { fontSize: 36, fontWeight: 'bold', color: '#01579B', marginBottom: 10 },
  taskItem: { paddingVertical: 8, borderBottomWidth: 1, borderBottomColor: '#E1F5FE' },
  taskText: { fontSize: 14, color: '#0277BD' },
  tipText: { fontSize: 14, color: '#0277BD', fontStyle: 'italic', lineHeight: 20 },
});
