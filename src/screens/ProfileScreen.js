import React, {useState,useEffect,useContext,useCallback} from 'react';
import {View,Text,TextInput,Pressable,Switch,FlatList,Alert,ActivityIndicator,KeyboardAvoidingView,ScrollView,Platform,StatusBar} from 'react-native';
import {SafeAreaView} from 'react-native-safe-area-context';
import {useFocusEffect} from '@react-navigation/native';
import {C} from '../context/AuthContext';
import {Button,Screen,Field} from '../components/UI';
import {auth,decode,encode} from '../services/firebase';
import {s} from '../styles/styles';
export default function Profile(){const {user,logout}=useContext(C);return <Screen><Text style={s.title}>Profile</Text><View style={s.card}><Text style={s.brand}>TF</Text><Text style={s.muted}>Signed in as</Text><Text style={s.cardTitle}>{user.email}</Text><Text style={s.muted}>Your tasks are synced to your account.</Text></View><Button title="Logout" onPress={logout}/></Screen>}
