import React, { useContext, useState } from 'react';
import { View, Text, ScrollView, StyleSheet, TouchableOpacity, TextInput, Modal } from 'react-native';
import { AppContext } from '../context/AppContext';

export default function ClothingScreen() {
  const { clothing, addClothing, incrementUsage, resetClothing, deleteClothing } = useContext(AppContext);
  const [modalVisible, setModalVisible] = useState(false);
  const [itemName, setItemName] = useState('');
  const [washAfter, setWashAfter] = useState('3');

  const handleAddItem = () => {
    if (itemName.trim() && washAfter) {
      addClothing({
        name: itemName,
        washAfter: parseInt(washAfter),
      });
      setItemName('');
      setWashAfter('3');
      setModalVisible(false);
    }
  };

  return (
    <View style={styles.container}>
      <ScrollView style={styles.scrollView}>
        {clothing.map(item => {
          const needsWash = item.usageCount >= item.washAfter;
          return (
            <View key={item.id} style={[styles.itemCard, needsWash && styles.itemCardAlert]}>
              <View style={styles.itemHeader}>
                <Text style={styles.itemName}>{item.name}</Text>
                <TouchableOpacity onPress={() => deleteClothing(item.id)}>
                  <Text style={styles.deleteButton}>✕</Text>
                </TouchableOpacity>
              </View>
              
              <Text style={styles.usageText}>
                Usos: {item.usageCount} / {item.washAfter}
              </Text>
              
              {needsWash && (
                <Text style={styles.alertText}>¡Toca lavar!</Text>
              )}
              
              <View style={styles.itemButtons}>
                <TouchableOpacity 
                  style={styles.useButton}
                  onPress={() => incrementUsage(item.id)}
                >
                  <Text style={styles.useButtonText}>+ Usar</Text>
                </TouchableOpacity>
                
                <TouchableOpacity 
                  style={styles.washButton}
                  onPress={() => resetClothing(item.id)}
                >
                  <Text style={styles.washButtonText}>Lavada</Text>
                </TouchableOpacity>
              </View>
            </View>
          );
        })}
      </ScrollView>

      <TouchableOpacity 
        style={styles.fab}
        onPress={() => setModalVisible(true)}
      >
        <Text style={styles.fabText}>+</Text>
      </TouchableOpacity>

      <Modal
        animationType="slide"
        transparent={true}
        visible={modalVisible}
        onRequestClose={() => setModalVisible(false)}
      >
        <View style={styles.modalContainer}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>Nueva Prenda</Text>
            
            <TextInput
              style={styles.input}
              placeholder="Nombre (ej: Chamarra negra)"
              value={itemName}
              onChangeText={setItemName}
              placeholderTextColor="#81D4FA"
            />
            
            <TextInput
              style={styles.input}
              placeholder="Lavar después de X usos"
              value={washAfter}
              onChangeText={setWashAfter}
              keyboardType="numeric"
              placeholderTextColor="#81D4FA"
            />

            <View style={styles.modalButtons}>
              <TouchableOpacity 
                style={[styles.modalButton, styles.cancelButton]}
                onPress={() => setModalVisible(false)}
              >
                <Text style={styles.cancelButtonText}>Cancelar</Text>
              </TouchableOpacity>
              
              <TouchableOpacity 
                style={[styles.modalButton, styles.addButton]}
                onPress={handleAddItem}
              >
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
  itemCard: { backgroundColor: '#FFFFFF', padding: 15, borderRadius: 10, marginBottom: 15, elevation: 2 },
  itemCardAlert: { borderWidth: 2, borderColor: '#FF6B6B' },
  itemHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  itemName: { fontSize: 18, fontWeight: 'bold', color: '#01579B', flex: 1 },
  deleteButton: { fontSize: 20 },
  usageText: { fontSize: 16, color: '#0277BD', marginTop: 8, fontWeight: 'bold' },
  alertText: { fontSize: 14, color: '#FF6B6B', marginTop: 5, fontWeight: 'bold' },
  itemButtons: { flexDirection: 'row', marginTop: 12, gap: 10 },
  useButton: { flex: 1, backgroundColor: '#0288D1', paddingVertical: 10, borderRadius: 5, alignItems: 'center' },
  useButtonText: { color: '#FFFFFF', fontWeight: 'bold' },
  washButton: { flex: 1, backgroundColor: '#4CAF50', paddingVertical: 10, borderRadius: 5, alignItems: 'center' },
  washButtonText: { color: '#FFFFFF', fontWeight: 'bold' },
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
