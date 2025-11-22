import React, { useEffect, useState, useRef } from 'react';
import { View, Text, Button, TextInput, TouchableOpacity, StyleSheet, Animated } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../navigation';
import lessons from '../data/lessons';
import { recordPractice, addXp } from '../services/xp';
import { nextDueDate } from '../services/spacedRepetition';
import * as Speech from 'expo-speech';

type Props = NativeStackScreenProps<RootStackParamList, 'Practice'>;

export default function PracticeScreen({ route, navigation }: Props) {
  const { lessonId } = route.params;
  const lesson = lessons.find(l => l.id === lessonId);
  const [idx, setIdx] = useState(0);
  const [answer, setAnswer] = useState('');
  const [feedback, setFeedback] = useState<string | null>(null);
  const fadeAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    const ex = lesson?.exercises[idx];
    if (ex?.type === 'listen' && ex.prompt) {
      Speech.speak(ex.prompt);
    }
  }, [idx]);

  if (!lesson) return <View style={styles.container}><Text>Lesson not found</Text></View>;
  const ex = lesson.exercises[idx];

  async function check() {
    const correct = answer.trim().toLowerCase() === ex.answer.trim().toLowerCase();
    await recordPractice(ex.id, correct);
    await addXp(correct ? 10 : 2);
    const due = nextDueDate(new Date().toISOString(), ex.difficulty || 2, correct);
    setFeedback(correct ? `Correct 🎉 (next due: ${due.slice(0,10)})` : `Incorrect — answer: ${ex.answer}`);
    // animate feedback
    fadeAnim.setValue(0);
    Animated.timing(fadeAnim, { toValue: 1, duration: 400, useNativeDriver: true }).start();
    if (correct) setAnswer('');
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>{lesson.title}</Text>
      <Text style={styles.prompt}>{ex.prompt}</Text>

      {ex.type === 'multiple_choice' && ex.options ? (
        ex.options.map(opt => (
          <TouchableOpacity key={opt} style={styles.option} onPress={() => { setAnswer(opt); check(); }}>
            <Text>{opt}</Text>
          </TouchableOpacity>
        ))
      ) : (
        <>
          <TextInput placeholder="Type your answer" value={answer} onChangeText={setAnswer} style={styles.input} />
          <View style={{height:8}} />
          <Button title="Check" onPress={check} />
          <View style={{height:8}} />
          <Button title="Listen (TTS)" onPress={() => Speech.speak(ex.prompt)} />
        </>
      )}

      {feedback && <Animated.Text style={{marginTop:12, opacity: fadeAnim}}>{feedback}</Animated.Text>}

      <View style={{height:12}} />
      <Button title={idx < lesson.exercises.length - 1 ? 'Next' : 'Finish'} onPress={() => {
        setFeedback(null);
        setAnswer('');
        if (idx < lesson.exercises.length - 1) setIdx(i => i+1);
        else navigation.goBack();
      }} />
    </View>
  );
}

const styles = StyleSheet.create({
  container:{ flex:1, padding:16 },
  title:{ fontWeight:'700', fontSize:18, marginBottom:12 },
  prompt:{ fontSize:16, marginBottom:12 },
  input:{ borderWidth:1, borderColor:'#ccc', padding:8, borderRadius:6, marginBottom:12 },
  option:{ padding:12, borderRadius:6, borderWidth:1, borderColor:'#ddd', marginBottom:8 }
});
