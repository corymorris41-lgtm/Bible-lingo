import React, { useEffect, useState } from 'react';
import { View, Text, FlatList, StyleSheet } from 'react-native';
import { db } from '../services/firebase';
import { collection, query, orderBy, limit, getDocs } from 'firebase/firestore';

type Entry = { id: string; displayName?: string; xp: number };

export default function LeaderboardScreen() {
  const [rows, setRows] = useState<Entry[]>([]);

  useEffect(() => {
    (async () => {
      try {
        const q = query(collection(db, 'leaderboards'), orderBy('xp', 'desc'), limit(50));
        const snap = await getDocs(q);
        const data = snap.docs.map(d => ({ id: d.id, ...(d.data() as any) }));
        setRows(data);
      } catch (e) {
        // Firestore not configured — show placeholder
        setRows([{ id: '1', displayName: 'Alice', xp: 120 }, { id: '2', displayName: 'Bob', xp: 95 }]);
      }
    })();
  }, []);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Leaderboard</Text>
      <FlatList data={rows} keyExtractor={(i) => i.id} renderItem={({item, index}) => (
        <View style={styles.row}><Text style={styles.rank}>{index+1}.</Text><Text style={styles.name}>{item.displayName || 'User'}</Text><Text style={styles.xp}>{item.xp} XP</Text></View>
      )} />
    </View>
  );
}

const styles = StyleSheet.create({
  container:{ flex:1, padding:16 },
  title:{ fontWeight:'700', fontSize:18, marginBottom:12 },
  row:{ flexDirection:'row', padding:8, borderBottomWidth:1, borderColor:'#eee', alignItems:'center' },
  rank:{ width:32, fontWeight:'700' },
  name:{ flex:1 },
  xp:{ width:80, textAlign:'right' }
});
