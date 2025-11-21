import React, { createContext, useState, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

export const AppContext = createContext();

export const AppProvider = ({ children }) => {
  const [tasks, setTasks] = useState([]);
  const [clothing, setClothing] = useState([]);
  const [cleaningDays, setCleaningDays] = useState([]);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const tasksData = await AsyncStorage.getItem('tasks');
      const clothingData = await AsyncStorage.getItem('clothing');
      const daysData = await AsyncStorage.getItem('cleaningDays');
      
      if (tasksData) setTasks(JSON.parse(tasksData));
      if (clothingData) setClothing(JSON.parse(clothingData));
      if (daysData) setCleaningDays(JSON.parse(daysData));
    } catch (error) {
      console.error('Error loading data:', error);
    }
  };

  const saveData = async (key, data) => {
    try {
      await AsyncStorage.setItem(key, JSON.stringify(data));
    } catch (error) {
      console.error('Error saving data:', error);
    }
  };

  const addTask = (task) => {
    const newTask = { ...task, id: Date.now().toString(), lastCompleted: null };
    const updatedTasks = [...tasks, newTask];
    setTasks(updatedTasks);
    saveData('tasks', updatedTasks);
  };

  const completeTask = (taskId) => {
    const updatedTasks = tasks.map(task =>
      task.id === taskId ? { ...task, lastCompleted: new Date().toISOString() } : task
    );
    setTasks(updatedTasks);
    saveData('tasks', updatedTasks);
  };

  const deleteTask = (taskId) => {
    const updatedTasks = tasks.filter(task => task.id !== taskId);
    setTasks(updatedTasks);
    saveData('tasks', updatedTasks);
  };

  const addClothing = (item) => {
    const newItem = { ...item, id: Date.now().toString(), usageCount: 0 };
    const updatedClothing = [...clothing, newItem];
    setClothing(updatedClothing);
    saveData('clothing', updatedClothing);
  };

  const incrementUsage = (itemId) => {
    const updatedClothing = clothing.map(item =>
      item.id === itemId ? { ...item, usageCount: item.usageCount + 1 } : item
    );
    setClothing(updatedClothing);
    saveData('clothing', updatedClothing);
  };

  const resetClothing = (itemId) => {
    const updatedClothing = clothing.map(item =>
      item.id === itemId ? { ...item, usageCount: 0 } : item
    );
    setClothing(updatedClothing);
    saveData('clothing', updatedClothing);
  };

  const deleteClothing = (itemId) => {
    const updatedClothing = clothing.filter(item => item.id !== itemId);
    setClothing(updatedClothing);
    saveData('clothing', updatedClothing);
  };

  const updateCleaningDays = (days) => {
    setCleaningDays(days);
    saveData('cleaningDays', days);
  };

  return (
    <AppContext.Provider value={{
      tasks, addTask, completeTask, deleteTask,
      clothing, addClothing, incrementUsage, resetClothing, deleteClothing,
      cleaningDays, updateCleaningDays
    }}>
      {children}
    </AppContext.Provider>
  );
};
