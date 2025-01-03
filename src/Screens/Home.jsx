import {Dimensions, StyleSheet, Text, View} from 'react-native';
import React from 'react';
import QRCode from 'react-native-qrcode-svg';
import LinearButton from '../Components/Buttons/LinearButton';

const Home = () => {
  return (
    <View style={styles.containter}>
      <View style={styles.topDesign}>
        <View style={styles.qrCodeBox}>
          <QRCode
            size={250}
            value="Just some string value"
            linearGradient={['#664400', '#a87000']}
            enableLinearGradient={true}
          />
        </View>
      </View>
      <View style={styles.btnContainer}>
        <LinearButton text={'Download'} />
        <LinearButton text={'View'} />
      </View>
    </View>
  );
};

export default Home;

const {height, width} = Dimensions.get('window');

const styles = StyleSheet.create({
  containter: {
    backgroundColor: '#fff',
    height: height,
  },
  topDesign: {
    height: height * 0.5,
    backgroundColor: '#62adea',
  },
  qrCodeBox: {
    alignSelf: 'center',
    marginTop: height * 0.1,
    padding: 20,
    backgroundColor: '#fff',
    borderRadius: 20,
    elevation: 10,
    shadowOffset: {
      width: 10,
      height: 10,
    },
    shadowOpacity: 1,
    shadowRadius: 10,
    shadowColor: '#000',
  },
  btnContainer: {
    marginVertical: 50,
    height: height * 0.18,
    justifyContent: 'space-between',
    width: width * 0.5,
    alignSelf: 'center',
  },
});
