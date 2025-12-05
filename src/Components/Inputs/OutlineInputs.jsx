import {Dimensions, StyleSheet, Text, TextInput, View} from 'react-native';
import React from 'react';
import Icon from 'react-native-vector-icons/FontAwesome';

const OutlineInputs = ({icon, name}) => {
  return (
    <View style={styles.inputBox}>
      <Icon name={icon} size={30} color="#daae71" />
      <TextInput
        placeholder={name}
        style={styles.inputs}
        placeholderTextColor={'#aaa'}
      />
    </View>
  );
};

export default OutlineInputs;

const {height, width} = Dimensions.get('window');

const styles = StyleSheet.create({
  inputBox: {
    borderColor: '#daae71',
    borderWidth: 2,
    width: '100%',
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 30,
    paddingVertical: 10,
    marginVertical: 10,
    borderRadius: 50,
  },
  inputs: {
    paddingHorizontal: 10,
    color: '#fff',
    fontSize: 16,
  },
});
