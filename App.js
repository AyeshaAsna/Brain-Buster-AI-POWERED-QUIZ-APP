import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { QuizProvider } from './src/context/QuizContext';
import InputScreen from './src/screens/InputScreen';
import QuestionScreen from './src/screens/QuestionScreen';
import ResultsScreen from './src/screens/ResultsScreen';

const Stack = createNativeStackNavigator();

const AppNavigator = () => {
  return (
    <Stack.Navigator
      screenOptions={{
        headerStyle: {
          backgroundColor: '#2c3e50',
        },
        headerTintColor: '#fff',
        headerTitleStyle: {
          fontWeight: 'bold',
        },
        cardStyle: {
          backgroundColor: '#f5f5f5',
        },
      }}
    >
      <Stack.Screen
        name="Input"
        component={InputScreen}
        options={{
          headerShown: false,
        }}
      />
      <Stack.Screen
        name="Question"
        component={QuestionScreen}
        options={{
          headerTitle: 'Quiz',
          headerBackTitle: 'Back',
          gestureEnabled: false,
        }}
      />
      <Stack.Screen
        name="Results"
        component={ResultsScreen}
        options={{
          headerTitle: 'Results',
          headerBackTitle: 'Back',
          gestureEnabled: false,
        }}
      />
    </Stack.Navigator>
  );
};

export default function App() {
  return (
    <QuizProvider>
      <NavigationContainer>
        <AppNavigator />
      </NavigationContainer>
    </QuizProvider>
  );
}
