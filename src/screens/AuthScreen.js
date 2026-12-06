import React, {useState,useEffect,useContext,useCallback} from 'react';
import {View,Text,TextInput,Pressable,Switch,FlatList,Alert,ActivityIndicator,KeyboardAvoidingView,ScrollView,Platform,StatusBar} from 'react-native';
import {SafeAreaView} from 'react-native-safe-area-context';
import {useFocusEffect} from '@react-navigation/native';
import {C} from '../context/AuthContext';
import {Button,Screen,Field} from '../components/UI';
import {auth,decode,encode} from '../services/firebase';
import {s} from '../styles/styles';
export default function Auth({navigation,route}){const register=route.name==='Register';const {save}=useContext(C);const [email,E]=useState(''),[pass,P]=useState(''),[confirm,Q]=useState(''),[busy,B]=useState(false),[error,X]=useState('');async function submit(){X('');if(!/^\S+@\S+\.\S+$/.test(email)||pass.length<6||(register&&confirm!==pass)){X('Valid email, password of 6+ characters and matching confirmation required.');return;}B(true);try{await save(await auth(email.trim(),pass,register));}catch(e){X(e.message)}finally{B(false)}}return <Screen><Text style={s.brand}>TASKFLOW</Text><Text style={s.muted}>Organize your day with confidence.</Text><Text style={s.title}>{register?'Create account':'Welcome to TaskFlow'}</Text><Field value={email} onChangeText={E} placeholder="Email"/><Field value={pass} onChangeText={P} placeholder="Password" secureTextEntry/>{register&&<Field value={confirm} onChangeText={Q} placeholder="Confirm password" secureTextEntry/>}<Text style={s.error}>{error}</Text><Button disabled={busy} title={busy?'Please wait…':register?'Register':'Login'} onPress={submit}/><Button title={register?'Back to login':'Create account'} onPress={()=>navigation.navigate(register?'Login':'Register')}/></Screen>}
