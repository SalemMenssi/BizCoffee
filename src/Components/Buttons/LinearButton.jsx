import {StyleSheet, Text, TouchableOpacity, View} from 'react-native';
import React from 'react';
import LinearGradient from 'react-native-linear-gradient';

const LinearButton = ({text, func}) => {
  return (
    <TouchableOpacity onPress={() => func()} style={styles.LinearButtonBox}>
      <LinearGradient
        style={styles.LinearButton}
        colors={['#fad95b', '#a87f2e']}>
        <Text style={styles.LinearButtonText}>{text}</Text>
      </LinearGradient>
    </TouchableOpacity>
  );
};

export default LinearButton;

const styles = StyleSheet.create({
  LinearButtonBox: {paddingHorizontal: 20},
  LinearButton: {paddingHorizontal: 10, paddingVertical: 20, borderRadius: 20},
  LinearButtonText: {
    fontSize: 20,
    alignSelf: 'center',
    color: '#0c375a',
    fontWeight: 'bold',
  },
});
