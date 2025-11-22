import React from 'react';
import { View, Text, Button, StyleSheet } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../navigation';

type Props = NativeStackScreenProps<RootStackParamList, 'Home'>;

export default function HomeScreen({ navigation }: Props) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Bible Duo — Learn the Bible step by step</Text>
      <Button title="Lessons" onPress={() => navigation.navigate('LessonList')} />
      <View style={{height:8}} />
      <Button title="Leaderboard" onPress={() => navigation.navigate('Leaderboard')} />
      <View style={{height:8}} />
      <Button title="Profile" onPress={() => navigation.navigate('Profile')} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex:1, alignItems:'center', justifyContent:'center', padding:20 },
  title: { fontSize:20, fontWeight:'700', marginBottom:20, textAlign:'center' }
});
