import React,{useContext} from 'react';
import {ActivityIndicator,Text} from 'react-native';
import {NavigationContainer} from '@react-navigation/native';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import {createBottomTabNavigator} from '@react-navigation/bottom-tabs';
import {C} from '../context/AuthContext';
import Auth from '../screens/AuthScreen';
import List from '../screens/TasksScreen';
import Details from '../screens/TaskDetailsScreen';
import LocationDetails from '../screens/LocationScreen';
import Edit from '../screens/EditTaskScreen';
import Create from '../screens/CreateTaskScreen';
import Profile from '../screens/ProfileScreen';
const Stack=createNativeStackNavigator(), Tab=createBottomTabNavigator();
function Tasks(){return <Stack.Navigator screenOptions={{headerTintColor:'#17324d',headerStyle:{backgroundColor:'#ffffff'},headerShadowVisible:false}}><Stack.Screen name="Tasks" component={List}/><Stack.Screen name="Details" component={Details}/><Stack.Screen name="Create" component={Create}/><Stack.Screen name="Edit" component={Edit}/><Stack.Screen name="Location" component={LocationDetails}/></Stack.Navigator>}
function Main(){return <Tab.Navigator screenOptions={{headerShown:false,tabBarIcon:({color})=><Text style={{color,fontSize:22}}>✓</Text>,tabBarActiveTintColor:'#2563eb',tabBarInactiveTintColor:'#64748b'}}><Tab.Screen name="My tasks" component={Tasks}/><Tab.Screen name="Profile" component={Profile}/></Tab.Navigator>}
export default function AppNavigator(){const {user,ready}=useContext(C);return !ready?<ActivityIndicator style={{flex:1}}/>:<NavigationContainer>{user?<Main/>:<Stack.Navigator screenOptions={{headerTintColor:'#17324d',headerStyle:{backgroundColor:'#ffffff'},headerShadowVisible:false}}><Stack.Screen name="Login" component={Auth}/><Stack.Screen name="Register" component={Auth}/></Stack.Navigator>}</NavigationContainer>;}
