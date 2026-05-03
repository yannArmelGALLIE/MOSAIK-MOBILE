import { View, Text, StyleSheet } from 'react-native'
import React from 'react'
import { Image } from 'expo-image'

const loginScreen = () => {
  return (
    <View style={style.container}>
      <Text>loginScreen</Text>
      <Image source={require("../../assets/images/react-logo.png")} style={{width: 200, height: 200}} />
    </View>
  )
}

const style = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  }
})

export default loginScreen