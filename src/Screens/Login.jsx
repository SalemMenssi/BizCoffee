import {
  ScrollView,
  StyleSheet,
  Text,
  View,
  Image,
  Dimensions,
} from 'react-native';
import React from 'react';
import LinearButton from '../Components/Buttons/LinearButton';
import {useNavigation} from '@react-navigation/native';
import OutlineInputs from '../Components/Inputs/OutlineInputs';

const Login = () => {
  const navigate = useNavigation();

  const login = () => {
    navigate.navigate('User');
  };
  return (
    <ScrollView style={styles.container}>
      <Image
        style={styles.logo}
        source={require('../Assets/Icons/6210093_3219756.png')}
        resizeMode="contain"
      />
      <Text style={styles.text}>
        Welcome To Our <Text style={styles.Subtext}>Coffie</Text>
      </Text>

      <View style={styles.btnBox}>
        <OutlineInputs icon={'envelope-o'} name={'email'} />
        <OutlineInputs icon={'key'} name={'password'} />
      </View>
      <LinearButton func={login} text={'Login'} />
    </ScrollView>
  );
};

export default Login;

const {height, width} = Dimensions.get('window');

const styles = StyleSheet.create({
  container: {height: height, backgroundColor: '#0c375a'},
  logo: {
    width: width * 0.8,
    resizeMode: 'contain',
    alignSelf: 'center',

    height: height * 0.4,
  },
  text: {color: '#fff', fontSize: width * 0.075, textAlign: 'center'},
  Subtext: {color: '#daae71', fontWeight: 'bold'},
  btnBox: {paddingVertical: 50, width: width * 0.9, alignSelf: 'center'},
});
