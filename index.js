import { StatusBar } from 'expo-status-bar';
import React, { useState, useEffect } from 'react';
import { StyleSheet, Text, View, TextInput, Button,ScrollView, Image, TouchableOpacity, Alert,
} from 'react-native';
import Listax from './components/Lista';
export default function App() {
  return(
    <View>
      <Listax />
    </View>
  );
}
