
import React, { useContext } from 'react';

import {
  View,
  ActivityIndicator,
  Text,
  StyleSheet,
} from 'react-native';

import {
  NavigationContainer,
} from '@react-navigation/native';

import {
  createNativeStackNavigator,
} from '@react-navigation/native-stack';

import {
  createBottomTabNavigator,
} from '@react-navigation/bottom-tabs';

import { C } from '../context/AuthContext';

import Auth from '../screens/AuthScreen';
import List from '../screens/TasksScreen';
import Details from '../screens/TaskDetailsScreen';
import LocationDetails from '../screens/LocationScreen';
import Edit from '../screens/EditTaskScreen';
import Create from '../screens/CreateTaskScreen';
import Profile from '../screens/ProfileScreen';

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

const stackOptions = {
  headerTintColor: '#17324d',
  headerStyle: {
    backgroundColor: '#ffffff',
  },
  headerShadowVisible: false,
  headerTitleStyle: {
    fontWeight: '700',
  },
};

function Tasks() {
  return (
    <Stack.Navigator screenOptions={stackOptions}>
      <Stack.Screen
        name="Tasks"
        component={List}
        options={{ title: 'TaskFlow' }}
      />

      <Stack.Screen
        name="Details"
        component={Details}
        options={{ title: 'Task details' }}
      />

      <Stack.Screen
        name="Create"
        component={Create}
        options={{ title: 'New task' }}
      />

      <Stack.Screen
        name="Edit"
        component={Edit}
        options={{ title: 'Edit task' }}
      />

      <Stack.Screen
        name="Location"
        component={LocationDetails}
        options={{ title: 'Task location' }}
      />
    </Stack.Navigator>
  );
}

function Main() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: route.name === 'Profile',

        headerStyle: {
          backgroundColor: '#ffffff',
        },

        headerShadowVisible: false,

        tabBarActiveTintColor: '#2563eb',
        tabBarInactiveTintColor: '#64748b',

        tabBarIcon: ({ color }) => (
          <Text
            style={{
              color,
              fontSize: 24,
            }}
          >
            {route.name === 'My tasks'
              ? '☷'
              : '♙'}
          </Text>
        ),
      })}
    >
      <Tab.Screen
        name="My tasks"
        component={Tasks}
      />

      <Tab.Screen
        name="Profile"
        component={Profile}
      />
    </Tab.Navigator>
  );
}

function LoadingScreen() {
  return (
    <View style={styles.container}>
      <View style={styles.logo}>
        <Text style={styles.logoText}>✓</Text>
      </View>

      <Text style={styles.title}>
        TaskFlow
      </Text>

      <ActivityIndicator
        size="large"
        color="#2563eb"
      />

      <Text style={styles.subtitle}>
        Starting TaskFlow...
      </Text>
    </View>
  );
}

export default function AppNavigator() {
  const { user, ready } = useContext(C);

  if (!ready) {
    return <LoadingScreen />;
  }

  return (
    <NavigationContainer>
      {user ? (
        <Main />
      ) : (
        <Stack.Navigator
          screenOptions={stackOptions}
        >
          <Stack.Screen
            name="Login"
            component={Auth}
          />

          <Stack.Screen
            name="Register"
            component={Auth}
          />
        </Stack.Navigator>
      )}
    </NavigationContainer>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f1f5f9',
    gap: 20,
  },

  logo: {
    width: 90,
    height: 90,
    borderRadius: 24,
    backgroundColor: '#2563eb',
    justifyContent: 'center',
    alignItems: 'center',
  },

  logoText: {
    color: '#ffffff',
    fontSize: 52,
    fontWeight: 'bold',
  },

  title: {
    color: '#17324d',
    fontSize: 36,
    fontWeight: 'bold',
  },

  subtitle: {
    color: '#64748b',
    fontSize: 16,
  },
});
