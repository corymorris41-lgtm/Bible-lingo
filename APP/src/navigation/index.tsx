import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import HomeScreen from '../screens/Home';
import LessonListScreen from '../screens/LessonList';
import LessonScreen from '../screens/Lesson';
import PracticeScreen from '../screens/Practice';
import ProfileScreen from '../screens/Profile';
import LeaderboardScreen from '../screens/Leaderboard';

export type RootStackParamList = {
  Home: undefined;
  LessonList: undefined;
  Lesson: { lessonId: string };
  Practice: { lessonId: string };
  Profile: undefined;
  Leaderboard: undefined;
};

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function RootNavigator() {
  return (
    <Stack.Navigator initialRouteName="Home" screenOptions={{ headerShown: true }}>
      <Stack.Screen name="Home" component={HomeScreen} />
      <Stack.Screen name="LessonList" component={LessonListScreen} options={{ title: 'Lessons' }} />
      <Stack.Screen name="Lesson" component={LessonScreen} options={{ title: 'Lesson' }} />
      <Stack.Screen name="Practice" component={PracticeScreen} options={{ title: 'Practice' }} />
      <Stack.Screen name="Profile" component={ProfileScreen} />
      <Stack.Screen name="Leaderboard" component={LeaderboardScreen} options={{ title: 'Leaderboard' }} />
    </Stack.Navigator>
  );
}
