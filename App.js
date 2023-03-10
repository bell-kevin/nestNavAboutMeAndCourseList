import React, { useState } from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { NavigationContainer, useNavigation } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { StyleSheet, Text, View, Image, TouchableOpacity, Dimensions, Button } from 'react-native';
import { AntDesign, Entypo, FontAwesome } from '@expo/vector-icons';
import { useFonts, OpenSans_700Bold } from '@expo-google-fonts/open-sans';

const { width } = Dimensions.get('window');

const skills = ['JavaScript', 'HTML', 'CSS', 'React', 'SQL', 'PHP', 'React Native'];

const HomeScreen = () => {
  return (
    <View style={[styles.container, { alignItems: 'center', justifyContent: 'center' }]}>
      <Text style={styles.name}>Kevin Bell</Text>
      <Text style={styles.studentInfo}>
        I am a student at Davis Technical College, studying Software
        Development. My goal is to become a full-stack developer.
      </Text>
    </View>
  );
};

const SkillsScreen = () => {
  return (
    <View style={[styles.container, { alignItems: 'center', justifyContent: 'center' }]}>
      <Text style={styles.name}>My Skills</Text>
      {skills.map((skill, index) => (
        <Text style={styles.skillsList} key={index}>{skill}</Text>
      ))}
    </View>
  );
};

const SchoolScreen = () => {
  const dtcImage = require('./assets/dtc.jpg');
  const navigation = useNavigation();

  return (
    <View style={[styles.container, { alignItems: 'center', justifyContent: 'center' }]}>
      <Text style={styles.school}>Davis Technical College</Text>
      <Image source={dtcImage} style={styles.image} />
      <Text style={styles.address}>550 East 300 South</Text>
      <Text style={styles.city}>
        Kaysville, Utah, United States of America 84037
      </Text>
      <Text style={styles.phone}>801-593-2500</Text>
      <Button
        title="View Courses"
        onPress={() => navigation.navigate('CourseList')}
        style={styles.button}
      />
    </View>
  );
};

const CourseListScreen = () => {
  return (
    <View style={[styles.container, { alignItems: 'center', justifyContent: 'center' }]}>
      <Text style={styles.courseList}>Course List</Text>
      <Text>Course 1</Text>
      <Text>Course 2</Text>
      <Text>Course 3</Text>
    </View>
  );
};

const Stack = createStackNavigator();
const Tab = createBottomTabNavigator();

const App = () => {
  const [loaded] = useFonts({
    OpenSans_700Bold,
  });

  if (!loaded) {
    return null;
  }

  return (
    <NavigationContainer>
      <Stack.Navigator>
        <Stack.Screen name="Home" component={TabNavigator} />
        <Stack.Screen name="CourseList" component={CourseListScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
};

const TabNavigator = () => {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        tabBarIcon: ({ focused, color, size }) => {
          let iconName;

          if (route.name === 'Home') {
            iconName = focused ? 'home' : 'home';
          } else if (route.name === 'Skills') {
            iconName = focused ? 'star' : 'star';
          } else if (route.name === 'School') {
            iconName = focused ? 'book' : 'book';
          }
          return <AntDesign name={iconName} size={size} color={color} />;
        },
      })}
      tabBarOptions={{
        activeTintColor: 'tomato',
        inactiveTintColor: 'gray',
      }}
    >
      <Tab.Screen name="Home" component={HomeScreen} />
      <Tab.Screen name="Skills" component={SkillsScreen} />
      <Tab.Screen name="School" component={SchoolScreen} />
    </Tab.Navigator>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
  name: {
    fontFamily: 'OpenSans_700Bold',
    fontSize: 30,
    marginBottom: 20,
  },
  studentInfo: {
    fontSize: 20,
    textAlign: 'center',
    marginHorizontal: 20,
  },
  school: {
    fontFamily: 'OpenSans_700Bold',
    fontSize: 30,
    marginBottom: 20,
  },
  image: {
    width: width * 0.8,
    height: width * 0.8,
    marginBottom: 20,
  },
  address: {
    fontSize: 20,
    marginBottom: 10,
  },
  city: {
    fontSize: 20,
    marginBottom: 10,
  },
  phone: {
    fontSize: 20,
    marginBottom: 10,
  },
  button: {
    marginTop: 20,
  },
  skillsList: {
    fontSize: 20,
    marginBottom: 10,
  },
  courseList: {
    fontFamily: 'OpenSans_700Bold',
    fontSize: 30,
    marginBottom: 20,
  },
});

export default App;