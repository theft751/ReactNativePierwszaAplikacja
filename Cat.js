import React, { useState } from 'react';
import { StyleSheet, Text, View, Image, TouchableOpacity } from 'react-native';

export default function Cat({ name, age }) {
  const [isFed, setIsFed] = useState(false);
  const [strokeCount, setStrokeCount] = useState(0);

  const handleFeed = () => {
    setIsFed(true);
  };

  const handleStroke = () => {
    setStrokeCount(strokeCount + 1);
  };

  return (
    <View style={styles.catContainer}>
      <Text style={styles.catName}>{name}</Text>
      <Text style={styles.catAge}>Wiek: {age} {age === 1 ? 'rok' : age < 5 ? 'lata' : 'lat'}</Text>
      <Text style={styles.greeting}>
        Witam, jestem kotem {name}, {age === 1 ? 'mam 1 rok' : age < 5 ? `mam ${age} lata` : `mam ${age} lat`}
      </Text>
      
      <Image
        source={isFed 
          ? require('./assets/happy-cat.png') 
          : require('./assets/cat-normal.jpg') 
        }
        style={styles.catImage}
      />

      <Text style={styles.strokeText}>Głaskań: {strokeCount} {strokeCount === 1 ? 'raz' : 'razy'}</Text>
      
      <View style={styles.buttonContainer}>
        <TouchableOpacity 
          style={styles.button}
          onPress={handleStroke}
        >
          <Text style={styles.buttonText}>GŁASKAJ</Text>
        </TouchableOpacity>
        
        <TouchableOpacity 
          style={[styles.button, isFed && styles.buttonDisabled]}
          onPress={handleFeed}
          disabled={isFed}
        >
          <Text style={styles.buttonText}>
            {isFed ? 'DZIĘKUJĘ' : 'NAKARM MNIE'}
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  catContainer: {
    backgroundColor: '#f0f0f0',
    marginHorizontal: 20,
    marginBottom: 15,
    padding: 15,
    borderRadius: 8,
  },
  catName: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 5,
  },
  catAge: {
    fontSize: 14,
    color: '#666',
    marginBottom: 5,
  },
  greeting: {
    fontSize: 14,
    marginBottom: 10,
    fontStyle: 'italic',
  },
  catImage: {
    width: 200,
    height: 200,
    alignSelf: 'center',
    marginVertical: 10,
  },
  strokeText: {
    fontSize: 14,
    textAlign: 'center',
    marginBottom: 10,
    color: '#e74c3c',
  },
  buttonContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  button: {
    backgroundColor: '#0099ff',
    padding: 12,
    flex: 1,
    marginHorizontal: 5,
    alignItems: 'center',
    borderRadius: 4,
  },
  buttonDisabled: {
    backgroundColor: '#95a5a6',
  },
  buttonText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: 'bold',
  },
});
