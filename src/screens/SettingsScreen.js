import React, { useContext, useState } from 'react';
import { View, Text, ScrollView, StyleSheet, TouchableOpacity } from 'react-native';
import { AppContext } from '../context/AppContext';
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function SettingsScreen() {
  const { cleaningDays, updateCleaningDays } = useContext(AppContext);
  const [userName, setUserName] = useState('');

  React.useEffect(() => {
    loadUserName();
  }, []);

  const loadUserName = async () => {
    const name = await AsyncStorage.getItem('user');
    setUserName(name || 'Usuario');
  };

  const days = [
    { id: 0, name: 'Domingo' },
    { id: 1, name: 'Lunes' },
    { id: 2, name: 'Martes' },
    { id: 3, name: 'Miércoles' },
    { id: 4, name: 'Jueves' },
    { id: 5, name: 'Viernes' },
    { id: 6, name: 'Sábado' },
  ];

  const toggleDay = (dayId) => {
    const newDays = cleaningDays.includes(dayId)
      ? cleaningDays.filter(d => d !== dayId)
      : [...cleaningDays, dayId];
    updateCleaningDays(newDays);
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Configuración</Text>
        <Text style={styles.userName}>{userName}</Text>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Días de Limpieza</Text>
        <Text style={styles.sectionSubtitle}>Selecciona los días que prefieres para limpiar</Text>
        
        {days.map(day => (
          <TouchableOpacity
            key={day.id}
            style={[
              styles.dayButton,
              cleaningDays.includes(day.id) && styles.dayButtonActive
            ]}
            onPress={() => toggleDay(day.id)}
          >
            <Text style={[
              styles.dayButtonText,
              cleaningDays.includes(day.id) && styles.dayButtonTextActive
            ]}>
              {day.name}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Acerca de</Text>
        <Text style={styles.infoText}>Clean Planner v1.0</Text>
        <Text style={styles.infoText}>Tu asistente de limpieza del hogar</Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#E1F5FE' },
  header: { backgroundColor: '#B3E5FC', padding: 20 },
  headerTitle: { fontSize: 28, fontWeight: 'bold', color: '#01579B' },
  userName: { fontSize: 16, color: '#0277BD', marginTop: 5 },
  section: { margin: 15, backgroundColor: '#FFFFFF', padding: 20, borderRadius: 15, elevation: 2 },
  sectionTitle: { fontSize: 18, fontWeight: 'bold', color: '#01579B', marginBottom: 5 },
  sectionSubtitle: { fontSize: 14, color: '#0277BD', marginBottom: 15 },
  dayButton: { backgroundColor: '#E1F5FE', padding: 15, borderRadius: 10, marginBottom: 10, borderWidth: 2, borderColor: '#E1F5FE' },
  dayButtonActive: { backgroundColor: '#0288D1', borderColor: '#0288D1' },
  dayButtonText: { fontSize: 16, color: '#0277BD', textAlign: 'center', fontWeight: 'bold' },
  dayButtonTextActive: { color: '#FFFFFF' },
  infoText: { fontSize: 14, color: '#0277BD', marginTop: 5 },
});
