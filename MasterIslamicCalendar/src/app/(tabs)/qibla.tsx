import { View, Text, StyleSheet } from 'react-native';

export default function QiblaScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Qibla Compass</Text>
      <Text>Compass visualization will go here.</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 20,
  },
});
