import React, { useContext } from 'react';
import { View, Text, ScrollView, StyleSheet } from 'react-native';
import { Calendar } from 'react-native-calendars';
import { AppContext } from '../context/AppContext';

export default function CalendarScreen() {
  const { tasks, clothing } = useContext(AppContext);

  const getMarkedDates = () => {
    const marked = {};
    const today = new Date();
    
    tasks.forEach(task => {
      if (!task.lastCompleted) return;
      const lastDate = new Date(task.lastCompleted);
      const nextDate = new Date(lastDate);
      nextDate.setDate(nextDate.getDate() + task.frequency);
      
      const dateStr = nextDate.toISOString().split('T')[0];
      if (!marked[dateStr]) {
        marked[dateStr] = { dots: [], marked: true };
      }
      marked[dateStr].dots.push({ color: '#0288D1' });
    });

    const todayStr = today.toISOString().split('T')[0];
    marked[todayStr] = { ...marked[todayStr], selected: true, selectedColor: '#B3E5FC' };

    return marked;
  };

  const getUpcomingTasks = () => {
    const today = new Date();
    const upcoming = [];
    
    tasks.forEach(task => {
      if (!task.lastCompleted) {
        upcoming.push({ ...task, daysUntil: 0 });
        return;
      }
      
      const lastDate = new Date(task.lastCompleted);
      const nextDate = new Date(lastDate);
      nextDate.setDate(nextDate.getDate() + task.frequency);
      
      const daysUntil = Math.ceil((nextDate - today) / (1000 * 60 * 60 * 24));
      if (daysUntil <= 7) {
        upcoming.push({ ...task, daysUntil, nextDate });
      }
    });
    
    return upcoming.sort((a, b) => a.daysUntil - b.daysUntil);
  };

  const upcomingTasks = getUpcomingTasks();

  return (
    <ScrollView style={styles.container}>
      <Calendar
        markedDates={getMarkedDates()}
        enableSwipeMonths={true}
        theme={{
          backgroundColor: '#E1F5FE',
          calendarBackground: '#FFFFFF',
          selectedDayBackgroundColor: '#0288D1',
          selectedDayTextColor: '#FFFFFF',
          todayTextColor: '#0288D1',
          dayTextColor: '#01579B',
          monthTextColor: '#01579B',
          textMonthFontWeight: 'bold',
          arrowColor: '#0288D1',
        }}
      />

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Próximas Tareas</Text>
        {upcomingTasks.map(task => (
          <View key={task.id} style={styles.taskCard}>
            <Text style={styles.taskName}>{task.name}</Text>
            <Text style={styles.taskDate}>
              {task.daysUntil === 0 ? '¡Hoy!' : 
               task.daysUntil === 1 ? 'Mañana' : 
               `En ${task.daysUntil} días`}
            </Text>
          </View>
        ))}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#E1F5FE' },
  section: { padding: 15 },
  sectionTitle: { fontSize: 20, fontWeight: 'bold', color: '#01579B', marginBottom: 15 },
  taskCard: { backgroundColor: '#FFFFFF', padding: 15, borderRadius: 10, marginBottom: 10, elevation: 2 },
  taskName: { fontSize: 16, fontWeight: 'bold', color: '#01579B' },
  taskDate: { fontSize: 14, color: '#0277BD', marginTop: 5 },
});
