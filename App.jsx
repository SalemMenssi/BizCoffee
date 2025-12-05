import {Dimensions, Image, StyleSheet, Text, View} from 'react-native';
import React from 'react';
import {
  HomeScreen,
  LoginScreen,
  MenuScreen,
  ProfileScreen,
} from './src/Screens';
import {createStackNavigator} from '@react-navigation/stack';
import {createBottomTabNavigator} from '@react-navigation/bottom-tabs';
import {NavigationContainer} from '@react-navigation/native';

const {height, width} = Dimensions.get('window');
const Stack = createStackNavigator();
const Tab = createBottomTabNavigator();

const User = () => {
  return (
    <Tab.Navigator
      initialRouteName="Home"
      screenOptions={({route}) => ({
        tabBarActiveTintColor: '#3C84AC',

        tabBarInactiveTintColor: '#383E44',
        tabBarStyle: {
          position: 'absolute',
          elevation: 10,
          shadowOffset: {
            width: 0,
            height: 15,
          },
          shadowOpacity: 1,
          shadowRadius: 16.5,
          shadowColor: '#000',

          borderTopWidth: 3,
          borderLeftWidth: 1,
          borderRightWidth: 1,
          borderColor: '#0c375a',

          backgroundColor: '#fff',
          borderRadius: 60,
          height: height * 0.1,
          marginBottom: height * 0.05,
          width: width * 0.9,
          left: width * 0.05,
        },
        headerShown: false,
      })}>
      <Tab.Screen
        name="Menu"
        component={MenuScreen}
        options={{
          title: '',
          tabBarIcon: ({size, focused, color}) => {
            return (
              <Image
                resizeMode="contain"
                style={{width: size * 1.5, height: size * 2, top: 5}}
                source={
                  focused
                    ? require('./src/Assets/TapBarIcon/menu_1420157.png')
                    : require('./src/Assets/TapBarIcon/menu_1420106.png')
                }
              />
            );
          },
        }}
      />
      <Tab.Screen
        name="Home"
        component={HomeScreen}
        options={{
          title: '',
          tabBarIcon: ({size, focused, color}) => {
            return (
              <Image
                resizeMode="contain"
                style={{
                  width: size * 2.2,
                  height: size * 2.2,
                  top: 6,
                  borderWidth: 1,
                }}
                source={
                  focused
                    ? require('./src/Assets/TapBarIcon/qr_4187196.png')
                    : require('./src/Assets/TapBarIcon/qr_4187157.png')
                }
              />
            );
          },
        }}
      />
      <Tab.Screen
        name="Profile"
        component={ProfileScreen}
        options={{
          title: '',
          tabBarIcon: ({size, focused, color}) => {
            return (
              <Image
                resizeMode="contain"
                style={{width: size * 1.5, height: size * 2, top: 5}}
                source={
                  focused
                    ? require('./src/Assets/TapBarIcon/user_2102633.png')
                    : require('./src/Assets/TapBarIcon/user_2102647.png')
                }
              />
            );
          },
        }}
      />
    </Tab.Navigator>
  );
};

const MyStack = () => {
  return (
    <Stack.Navigator
      screenOptions={{headerShown: false}}
      initialRouteName="Login">
      <Stack.Screen name="Login" component={LoginScreen} />
      <Stack.Screen name="User" component={User} />
    </Stack.Navigator>
  );
};

const App = () => {
  return (
    <NavigationContainer>
      <MyStack />
    </NavigationContainer>
  );
};

export default App;

const styles = StyleSheet.create({});
