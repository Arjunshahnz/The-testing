import { SafeAreaView, StyleSheet, Text, View } from 'react-native';

export function MainScreen() {
  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        <Text style={styles.eyebrow}>SpotSaver</Text>
        <Text style={styles.title}>Save favorite spots for later.</Text>
        <Text style={styles.subtitle}>
          A clean Expo starter screen ready for maps, lists, and saved places.
        </Text>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#F7F5EF',
  },
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 24,
  },
  eyebrow: {
    color: '#256D5A',
    fontSize: 16,
    fontWeight: '700',
    letterSpacing: 1.5,
    marginBottom: 12,
    textTransform: 'uppercase',
  },
  title: {
    color: '#17211C',
    fontSize: 32,
    fontWeight: '700',
    lineHeight: 38,
    marginBottom: 16,
    textAlign: 'center',
  },
  subtitle: {
    color: '#4F5B55',
    fontSize: 17,
    lineHeight: 24,
    maxWidth: 320,
    textAlign: 'center',
  },
});
