import React, { useContext, useState } from 'react';
import { View, Text, ScrollView, StyleSheet, TouchableOpacity, TextInput, Modal } from 'react-native';
import { AppContext } from '../context/AppContext';

export default function TasksScreen() {
  const { tasks, addTask, completeTask, deleteTask } = useContext(AppContext);
  const [modalVisible, setModalVisible] = useState(false);
  const [taskName, setTaskName] = useState('');
  const [frequency, setFrequency] = useState('7');

  const handleAddTask = () => {
    if (taskName.trim() && frequency) {
      addTask({ name: taskName, frequency: parseInt(frequency) });
      setTaskName('');
      setFrequency('7');
      setModalVisible(false);
    }
  };

  const getTaskStatus = (task) => {
    if (!task.lastCompleted) return { status: 'Pendiente', color: '#FF6B6B' };
    const lastDate = new Date(task.lastCompleted);
    const today = new Date();
    const daysDiff = Math.floor((today - lastDate) / (1000 * 60 * 60 * 24));
    if (daysDiff >= task.frequency) return { status: 'Pendiente', color: '#FF6B6B' };
    return { status: `Hecha hace ${daysDiff} días`, color: '#4CAF50' };
  };

  return (
    <View style={styles.container}>
      <ScrollView style={styles.scrollView}>
        {tasks.map(task => {
          const { status, color } = getTaskStatus(task);
          return (
            <View key={task.id} style={styles.taskCard}>
              <View style={styles.taskHeader}>
                <Text style={styles.taskName}>{task.name}</Text>
                <TouchableOpacity onPress={() => deleteTask(task.id)}>
                  <Text style={styles.deleteButton}>✕</Text>
                </TouchableOpacity>
              </View>
              <Text style={styles.taskFrequency}>Cada {task.frequency} días</Text>
              <View style={styles.taskFooter}>
                <Text style={[styles.taskStatus, { color }]}>{status}</Text>
                <TouchableOpacity style={styles.completeButton} onPress={() => completeTask(task.id)}>
                  <Text style={styles.completeButtonText}>Completar</Text>
                </TouchableOpacity>
              </View>
            </View>
          );
        })}
      </ScrollView>

      <TouchableOpacity style={styles.fab} onPress={() => setModalVisible(true)}>
        <Text style={styles.fabText}>+</Text>
      </TouchableOpacity>

      <Modal animationType="slide" transparent={true} visible={modalVisible} onRequestClose={() => setModalVisible(false)}>
        <View style={styles.modalContainer}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>Nueva Tarea</Text>
            <TextInput style={styles.input} placeholder="Nombre de la tarea" value={taskName} onChangeText={setTaskName} placeholderTextColor="#81D4FA" />
            <TextInput style={styles.input} placeholder="Frecuencia (días)" value={frequency} onChangeText={setFrequency} keyboardType="numeric" placeholderTextColor="#81D4FA" />
            <View style={styles.modalButtons}>
              <TouchableOpacity style={[styles.modalButton, styles.cancelButton]} onPress={() => setModalVisible(false)}>
                <Text style={styles.cancelButtonText}>Cancelar</Text>
              </TouchableOpacity>
              <TouchableOpacity style={[styles.modalButton, styles.addButton]} onPress={handleAddTask}>
                <Text style={styles.addButtonText}>Agregar</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#E1F5FE' },
  scrollView: { flex: 1, padding: 15 },
  taskCard: { backgroundColor: '#FFFFFF', padding: 15, borderRadius: 10, marginBottom: 15, elevation: 2 },
  taskHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  taskName: { fontSize: 18, fontWeight: 'bold', color: '#01579B', flex: 1 },
  deleteButton: { fontSize: 20 },
  taskFrequency: { fontSize: 14, color: '#0277BD', marginTop: 5 },
  taskFooter: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: 10 },
  taskStatus: { fontSize: 14, fontWeight: 'bold' },
  completeButton: { backgroundColor: '#0288D1', paddingVertical: 8, paddingHorizontal: 15, borderRadius: 5 },
  completeButtonText: { color: '#FFFFFF', fontWeight: 'bold' },
  fab: { position: 'absolute', right: 20, bottom: 20, backgroundColor: '#0288D1', width: 60, height: 60, borderRadius: 30, justifyContent: 'center', alignItems: 'center', elevation: 5 },
  fabText: { color: '#FFFFFF', fontSize: 30, fontWeight: 'bold' },
  modalContainer: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: 'rgba(0,0,0,0.5)' },
  modalContent: { backgroundColor: '#FFFFFF', padding: 25, borderRadius: 15, width: '85%' },
  modalTitle: { fontSize: 24, fontWeight: 'bold', color: '#01579B', marginBottom: 20, textAlign: 'center' },
  input: { backgroundColor: '#E1F5FE', padding: 12, borderRadius: 8, fontSize: 16, color: '#01579B', marginBottom: 15, borderWidth: 1, borderColor: '#81D4FA' },
  modalButtons: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 10 },
  modalButton: { flex: 1, paddingVertical: 12, borderRadius: 8, marginHorizontal: 5 },
  cancelButton: { backgroundColor: '#E1F5FE' },
  cancelButtonText: { color: '#0277BD', textAlign: 'center', fontWeight: 'bold' },
  addButton: { backgroundColor: '#0288D1' },
  addButtonText: { color: '#FFFFFF', textAlign: 'center', fontWeight: 'bold' },
});
