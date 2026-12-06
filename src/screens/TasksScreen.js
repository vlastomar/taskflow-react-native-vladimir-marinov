import React, {useState,useEffect,useContext,useCallback} from 'react';
import {View,Text,TextInput,Pressable,Switch,FlatList,Alert,ActivityIndicator,KeyboardAvoidingView,ScrollView,Platform,StatusBar} from 'react-native';
import {SafeAreaView} from 'react-native-safe-area-context';
import {useFocusEffect} from '@react-navigation/native';
import {C} from '../context/AuthContext';
import {Button,Screen,Field} from '../components/UI';
import {auth,decode,encode} from '../services/firebase';
import {s} from '../styles/styles';
export default function List({navigation}) {
  const {api}=useContext(C);
  const [items,I]=useState([]),[busy,B]=useState(true),[error,E]=useState('');
  const [filter,F]=useState('All'),[query,Q]=useState('');
  const load=useCallback(async()=>{B(true);E('');try{
    let documents=[],pageToken='';
    do {const d=await api('?pageSize=100'+(pageToken?'&pageToken='+encodeURIComponent(pageToken):''));documents.push(...(d.documents||[]));pageToken=d.nextPageToken||'';} while(pageToken);
    I(documents.map(decode));
  }catch(e){E(e.message)}finally{B(false)}},[api]);
  useFocusEffect(useCallback(()=>{load()},[load]));
  const completed=items.filter(x=>x.done).length;
  const visible=items.filter(x=>(filter==='All'||(filter==='Completed'?x.done:!x.done))&&`${x.title} ${x.description}`.toLowerCase().includes(query.trim().toLowerCase()));
  return <SafeAreaView style={s.page} edges={['bottom','left','right']}>
    <View style={{padding:16,gap:12}}>
      <Text style={s.title}>My tasks</Text><Text style={s.muted}>Plan your day. Make progress.</Text>
      <View style={s.stats}>{[['Total',items.length],['Active',items.length-completed],['Done',completed]].map(([label,count])=><View key={label} style={s.stat}><Text style={s.statNumber}>{count}</Text><Text style={s.muted}>{label}</Text></View>)}</View>
      <Button title="+ New task" onPress={()=>navigation.navigate('Create')}/>
      <Field value={query} onChangeText={Q} placeholder="Search tasks..."/>
      <View style={s.filters}>{['All','Active','Completed'].map(x=><Pressable key={x} onPress={()=>F(x)} style={[s.chip,filter===x&&s.selected]}><Text style={{color:filter===x?'white':'#334155',fontWeight:'600'}}>{x}</Text></Pressable>)}</View>
      {!!error&&<Text style={s.error}>{error}</Text>}
    </View>
    <FlatList contentContainerStyle={{padding:16,gap:12}} data={visible} keyExtractor={x=>x.id} refreshing={busy} onRefresh={load} ListEmptyComponent={<Text style={s.muted}>{busy?'Loading…':'No matching tasks. Pull to refresh.'}</Text>} renderItem={({item})=>{
      const color=item.priority==='High'?'#b42318':item.priority==='Low'?'#15803d':'#a16207';
      return <Pressable onPress={()=>navigation.navigate('Details',{id:item.id})} style={[s.card,{borderLeftWidth:4,borderLeftColor:color}]}><Text style={s.cardTitle}>{item.title}</Text><Text numberOfLines={2} style={s.muted}>{item.description}</Text><View style={s.filters}><Text style={{color,fontWeight:'700'}}>{item.priority}</Text><Text style={{color:item.done?'#15803d':'#475569'}}>{item.done?'✓ Completed':'○ Active'}</Text></View><Text style={{color:'#2563eb',fontWeight:'600'}}>View details ›</Text></Pressable>;
    }}/>
  </SafeAreaView>
}
