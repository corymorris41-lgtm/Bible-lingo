import React, { useState } from 'react';
import { View, Text, Button, StyleSheet } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../navigation';
import lessons from '../data/lessons';

type Props = NativeStackScreenProps<RootStackParamList, 'Lesson'>;

export default function LessonScreen({ route, navigation }: Props) {
  const { lessonId } = route.params;
  const lesson = lessons.find(l => l.id === lessonId);
  const [index, setIndex] = useState(0);
  if (!lesson) return <View style={styles.container}><Text>Lesson not found</Text></View>;

  const exercise = lesson.exercises[index];

  return (
    <View style={styles.container}>
      <Text style={styles.title}>{lesson.title}</Text>
      <Text style={styles.prompt}>{exercise.prompt}</Text>
      <Button title="Practice" onPress={() => navigation.navigate('Practice', { lessonId: lesson.id })} />
      <View style={{height:12}} />
      <Button title={index < lesson.exercises.length - 1 ? "Next Exercise" : "Finish Lesson"} onPress={() => {
        if (index < lesson.exercises.length - 1) setIndex(i => i+1);
        else navigation.goBack();
      }} />
    </View>
  );
}

const styles = StyleSheet.create({
  container:{ flex:1, padding:16, alignItems:'center' },
  title:{ fontWeight:'700', fontSize:18, marginBottom:12 },
  prompt:{ fontSize:16, marginBottom:20 }
});
