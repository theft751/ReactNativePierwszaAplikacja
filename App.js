import React, { useState } from 'react';
import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, TextInput, ScrollView } from 'react-native';
import Cat from './Cat';

export default function App() {
  const [inputText, setInputText] = useState('');

  return (
    <View style={styles.container}>
      <StatusBar style="auto" />
      
      <ScrollView style={styles.scrollView} contentContainerStyle={styles.scrollContent}>
        <Text style={styles.title}>Aplikacja do pielęgnacji kotów</Text>
        
        {/* Pole tekstowe z podglądem */}
        <View style={styles.textInputSection}>
          <TextInput
            style={styles.textInput}
            placeholder="Możesz wpisać tekst"
            value={inputText}
            onChangeText={setInputText}
          />
          {inputText.length > 0 && (
            <Text style={styles.previewText}>{inputText}</Text>
          )}
        </View>

        {/* Trzy koty */}
        <Cat name="Mruczek" age={1} />
        <Cat name="Kicia" age={2} />
        <Cat name="Filemon" age={3} />
        
        <View style={styles.footer}>
          <Text style={styles.footerText}>DZIĘKUJĘ</Text>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingTop: 40,
    paddingBottom: 20,
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 15,
    paddingHorizontal: 20,
  },
  textInputSection: {
    paddingHorizontal: 20,
    marginBottom: 20,
  },
  textInput: {
    borderWidth: 1,
    borderColor: '#ccc',
    padding: 10,
    fontSize: 16,
    backgroundColor: '#fff',
  },
  previewText: {
    marginTop: 10,
    fontSize: 14,
    color: '#666',
  },
  footer: {
    padding: 20,
    alignItems: 'center',
  },
  footerText: {
    fontSize: 14,
    color: '#999',
  },
});
