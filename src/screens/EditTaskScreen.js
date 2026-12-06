import React, {useState,useEffect,useContext,useCallback} from 'react';
import {View,Text,TextInput,Pressable,Switch,FlatList,Alert,ActivityIndicator,KeyboardAvoidingView,ScrollView,Platform,StatusBar} from 'react-native';
import {SafeAreaView} from 'react-native-safe-area-context';
import {useFocusEffect} from '@react-navigation/native';
import {C} from '../context/AuthContext';
import {Button,Screen,Field} from '../components/UI';
import {auth,decode,encode} from '../services/firebase';
import {s} from '../styles/styles';
import {useTask} from '../hooks/useTask';
import TaskForm from '../components/TaskForm';
export default function Edit({route,navigation}){const {task,error}=useTask(route.params.id);return task?<TaskForm initial={task} navigation={navigation}/>:<Screen><Text>{error||'Loading…'}</Text></Screen>}
