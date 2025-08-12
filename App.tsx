import { StatusBar } from 'expo-status-bar';
import {
  Keyboard,
  KeyboardAvoidingView,
  Platform,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import Task from './components/Task';
import { useState } from 'react';

type TaskType = {
  id: number;
  text: string,
  completed: boolean
}
export default function App() {

  const [ task, setTask] = useState<string>("");
  const [ tasks, setTasks] = useState<TaskType[]>([])
  const [idCounter, setIdCounter] = useState<number>(1); // To assign unique IDs

  const handleAddTask = () => {
    if(task.trim() == '') return;

   const newTask: TaskType = {
    id: idCounter,
    text: task,
    completed: false
   }

   setTasks([...tasks, newTask]);
   setIdCounter(idCounter+1);
   setTask("")
   Keyboard.dismiss();
  }

  const completeTask = (id: number)=> {
    setTasks(
      tasks.map((task)=> task.id== id ? { ...task, completed: !task.completed}  : task)
    )
  }

  const activeTasks = tasks.filter((task) => !task.completed)
  const completedTasks = tasks.filter((task)=> task.completed )

  return (
    <SafeAreaView style={styles.container}>
        <StatusBar style='auto' />
       <ScrollView
        contentContainerStyle={{
          paddingBottom: 80
        }}
        keyboardShouldPersistTaps='handled'
      >
      {/* todays tasks */}
      <View style={styles.tasksWrapper}>
        <Text style={styles.sectionTitle}> Today's Tasks ({`${activeTasks.length}/${tasks.length}`})</Text>

        <View style={styles.items}>
          {
            activeTasks.length == 0 ? <Text> No Tasks Yet!</Text>
            :
             activeTasks.map((task)=> {
              return  <Task key={task.id} task={task} completeTask={completeTask}/>
            })
          }
         
        </View>
      </View>

      {/* Completed Tasks */}
        {completedTasks.length > 0 && (
          <View style={styles.completedTasksWrapper}>
            <Text style={styles.completedTitle}>Completed</Text>
            {completedTasks.map((task) => (
              <Task
                key={task.id}
                task={task}
                completeTask={completeTask}
              />
            ))}
          </View>
        )}
         </ScrollView>

      {/*  write task */}
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'height' : 'padding'}
        keyboardVerticalOffset={Platform.OS === 'ios' ? 90 : 20}
        style={styles.writeTaskWrapper}
      >
        <TextInput testID="task-input" style={styles.input} placeholder="write a task" value={task}  onChangeText={text => setTask(text)}/>

        <TouchableOpacity testID="add-button" onPress={()=> handleAddTask()}>
          <View style={styles.addWrapper}>
            <Text style={styles.addText}>+</Text>
          </View>
        </TouchableOpacity>
      </KeyboardAvoidingView>
     
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#E8EAED',
  },
  tasksWrapper: {
    paddingTop: 80,
    paddingHorizontal: 20,
  },
   completedTasksWrapper: {
    paddingHorizontal: 20,
    paddingBottom: 80
  },
  sectionTitle: {
    fontSize: 24,
    fontWeight: 'bold',
  },
  items: {
    marginTop: 30,
  },
  writeTaskWrapper: {
    position: 'absolute',
    bottom: 0,
    width: "100%",
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    borderTopWidth: 1,
    paddingVertical: 10,
    paddingHorizontal: 20,
    backgroundColor: '#E8EAED',
  },
  input: {
    paddingVertical: 15,
    paddingHorizontal: 15,
    backgroundColor: '#FFF',
    borderRadius: 60,
    width: 250,
    borderColor: '#C0C0C0',
    borderWidth: 1
  },
  addWrapper: {
    width: 60,
    height: 60,
    backgroundColor: '#FFF',
    borderRadius: 60,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1
  },
  addText: {
    fontSize: 24,
  },
  completedSection: {
    marginTop: 40,
  },
  completedTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: '#555',
    marginBottom: 10,
  },
});
