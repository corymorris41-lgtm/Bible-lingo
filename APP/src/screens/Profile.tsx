import React, { useEffect, useState, useRef } from 'react';
import { View, Text, StyleSheet, Button, Animated } from 'react-native';
import { getProgress } from '../services/xp';
import { signInAnonymously } from 'firebase/auth';
import { auth } from '../services/firebase';

export default function ProfileScreen() {
  const [xp, setXp] = useState(0);
  const [streak, setStreak] = useState(0);
  const xpAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    (async () => {
      const p = await getProgress();
      setXp(p.xp || 0);
      setStreak(p.streakDays || 0);
      xpAnim.setValue(p.xp || 0);
    })();
  }, []);

  function pulseXp(newXp: number) {
    Animated.sequence([
      Animated.timing(xpAnim, { toValue: newXp + 20, duration: 300, useNativeDriver: false }),
      Animated.timing(xpAnim, { toValue: newXp, duration: 200, useNativeDriver: false })
    ]).start();
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Profile</Text>
      <Animated.Text style={[styles.stat, { fontSize: xpAnim.interpolate({ inputRange: [0, 200], outputRange: [16, 28] }) }]}>
        XP: {xp}
      </Animated.Text>
      <Text style={styles.stat}>Streak: {streak} days</Text>
      <View style={{height:12}} />
      <Button title="Sign in (Firebase anon)" onPress={async () => {
        try {
          const result = await signInAnonymously(auth);
          alert('Signed in anonymously (Firebase) — now you can sync to leaderboards');
          // pulse to show sync (demo)
          pulseXp(xp);
        } catch (e) { alert('Firebase sign-in failed — configure firebase config first'); }
      }} />
    </View>
  );
}

const styles = StyleSheet.create({
  container:{ flex:1, padding:16 },
  title:{ fontWeight:'700', fontSize:18, marginBottom:12 },
  stat:{ fontSize:16, marginBottom:6 }
});
