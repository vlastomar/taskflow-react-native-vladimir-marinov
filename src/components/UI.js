import React, {useState,useEffect,useContext,useCallback} from 'react';
import {View,Text,TextInput,Pressable,Switch,FlatList,Alert,ActivityIndicator,KeyboardAvoidingView,ScrollView,Platform,StatusBar} from 'react-native';
import {SafeAreaView} from 'react-native-safe-area-context';
import {useFocusEffect} from '@react-navigation/native';
import {s} from '../styles/styles';
export function Button({title,onPress,disabled,color}){return <Pressable accessibilityRole="button" disabled={disabled} onPress={onPress} style={({pressed})=>[s.button,{backgroundColor:color||'#2563eb',opacity:disabled?0.45:pressed?0.8:1}]}><Text style={s.buttonText}>{title}</Text></Pressable>}
export function Screen({children}){return <SafeAreaView style={s.page} edges={['bottom','left','right']}><KeyboardAvoidingView style={{flex:1}} behavior={Platform.OS==='ios'?'padding':undefined}><ScrollView keyboardShouldPersistTaps="handled" contentContainerStyle={{gap:14,padding:20}}>{children}</ScrollView></KeyboardAvoidingView></SafeAreaView>}
export function Field({value,onChangeText,placeholder,secureTextEntry}){return <TextInput style={s.input} autoCapitalize="none" {...{value,onChangeText,placeholder,secureTextEntry}}/>}
