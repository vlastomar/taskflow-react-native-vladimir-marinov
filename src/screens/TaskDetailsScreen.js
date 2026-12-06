import React, {useState,useEffect,useContext,useCallback} from 'react';
import {View,Text,TextInput,Pressable,Switch,FlatList,Alert,ActivityIndicator,KeyboardAvoidingView,ScrollView,Platform,StatusBar} from 'react-native';
import {SafeAreaView} from 'react-native-safe-area-context';
import {useFocusEffect} from '@react-navigation/native';
import {C} from '../context/AuthContext';
import {Button,Screen,Field} from '../components/UI';
import {auth,decode,encode} from '../services/firebase';
import {s} from '../styles/styles';
import {useTask} from '../hooks/useTask';
export default function Details({route,navigation}){const {api}=useContext(C);const {id}=route.params;const {task,error}=useTask(id);return <Screen>{!task?<Text>{error||'Loading…'}</Text>:<><Text style={s.title}>{task.title}</Text><Text>{task.description}</Text><Text>Priority: {task.priority}</Text><Text>{task.done?'Completed':'Open'}</Text><Text>Location: {task.location||'Not attached'}</Text><Button title="Edit" onPress={()=>navigation.navigate('Edit',{id})}/><Button title="Location details" onPress={()=>navigation.navigate('Location',{id})}/><Button color="#b42318" title="Delete" onPress={()=>Alert.alert('Delete task?','This cannot be undone.',[{text:'Cancel'},{text:'Delete',onPress:async()=>{try{await api('/'+id,'DELETE');navigation.goBack()}catch(e){Alert.alert('Error',e.message)}}}])}/></>}</Screen>}
