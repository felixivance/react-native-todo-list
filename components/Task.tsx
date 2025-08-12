import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';

type Props = {
  task: TaskType;
  completeTask: (index: number) => void;
};

type TaskType = {
  id: number;
  text: string;
  completed: boolean;
};
const Task = ({ task, completeTask }: Props) => {
  return (
    <TouchableOpacity onPress={() => completeTask(task.id)}>
      <View style={styles.item}>
        <View style={styles.itemLeft}>
          <View style={styles.marker}>
            <Text style={styles.markerText}>{task.completed ? '✓' : ''}</Text>
        </View>
          <Text  style={[
            styles.text,
            task.completed ? styles.completedText : undefined,
            ]}>{task.text}</Text>
        </View>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  item: {
    backgroundColor: '#FFF',
    padding: 15,
    borderRadius: 10,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 20,
  },
  itemLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flexWrap: 'wrap',
  },
  square: {
    width: 24,
    height: 24,
    backgroundColor: '#55BCF6',
    opacity: 0.4,
    borderRadius: 5,
    marginRight: 15,
  },
  itemText: {
    maxWidth: '80%',
  },
  circular: {
    width: 12,
    height: 12,
    borderColor: '#55BCF6',
    borderWidth: 2,
    borderRadius: 5,
  },
  marker: {
    width: 20,
    height: 20,
    borderRadius: 10,
    borderWidth: 2,
    borderColor: '#007BFF',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 10,
  },
  markerText: {
    color: '#007BFF',
    fontWeight: 'bold',
  },
   text: {
    fontSize: 16,
    flex: 1,
  },
  completedText: {
    textDecorationLine: 'line-through',
    color: '#888',
    fontStyle: 'italic',
  },
});

export default Task;
