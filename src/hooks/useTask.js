import React, {useState,useEffect,useContext,useCallback} from 'react';
import {View,Text,TextInput,Pressable,Switch,FlatList,Alert,ActivityIndicator,KeyboardAvoidingView,ScrollView,Platform,StatusBar} from 'react-native';
import {SafeAreaView} from 'react-native-safe-area-context';
import {useFocusEffect} from '@react-navigation/native';
import {C} from '../context/AuthContext';
import {Button,Screen,Field} from '../components/UI';
import {auth,decode,encode} from '../services/firebase';
import {s} from '../styles/styles';
export function useTask(id){const {api}=useContext(C);const [task,T]=useState(null),[error,E]=useState('');useFocusEffect(useCallback(()=>{let active=true;T(null);E('');api('/'+id).then(d=>{if(active)T(decode(d))}).catch(e=>{if(active)E(e.message)});return()=>{active=false}},[api,id]));return {task,error}}
