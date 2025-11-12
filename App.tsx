import React from 'react';
import { StyleSheet, View, ScrollView, Text } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { Button, Card } from './src/components';

export default function App() {
  const handlePress = () => {
    console.log('Button pressed!');
  };

  return (
    <View style={styles.container}>
      <StatusBar style="auto" />
      <ScrollView 
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
      >
        <Text style={styles.header}>Atolls POC</Text>
        <Text style={styles.subtitle}>React Native + Storybook Demo</Text>
        
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Buttons</Text>
          <View style={styles.buttonContainer}>
            <Button label="Primary" variant="primary" onPress={handlePress} />
          </View>
          <View style={styles.buttonContainer}>
            <Button label="Secondary" variant="secondary" onPress={handlePress} />
          </View>
          <View style={styles.buttonContainer}>
            <Button label="Outline" variant="outline" onPress={handlePress} />
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Cards</Text>
          <Card
            title="Welcome Card"
            description="This is an example of a card component rendered in the React Native app."
            elevation="medium"
            padding="medium"
          />
          <View style={{ height: 16 }} />
          <Card
            title="High Elevation Card"
            description="This card has a more prominent shadow effect."
            elevation="high"
            padding="large"
          />
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F5F5'
  },
  scrollView: {
    flex: 1
  },
  scrollContent: {
    padding: 20,
    paddingTop: 60
  },
  header: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#000',
    marginBottom: 8
  },
  subtitle: {
    fontSize: 16,
    color: '#666',
    marginBottom: 32
  },
  section: {
    marginBottom: 32
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: '#000',
    marginBottom: 16
  },
  buttonContainer: {
    marginBottom: 12
  }
});

