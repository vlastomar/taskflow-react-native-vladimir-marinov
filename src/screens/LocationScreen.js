import React, {useState,useEffect,useContext,useCallback} from 'react';
import {View,Text,TextInput,Pressable,Switch,FlatList,Alert,ActivityIndicator,KeyboardAvoidingView,ScrollView,Platform,StatusBar} from 'react-native';
import {SafeAreaView} from 'react-native-safe-area-context';
import {useFocusEffect} from '@react-navigation/native';
import {C} from '../context/AuthContext';
import {Button,Screen,Field} from '../components/UI';
import {auth,decode,encode} from '../services/firebase';
import {s} from '../styles/styles';
import {useTask} from '../hooks/useTask';
export default function LocationDetails({route}){const {task,error}=useTask(route.params.id);return <Screen><Text style={s.title}>Task location</Text><Text>{task?task.location||'No location attached':error||'Loading…'}</Text></Screen>}
