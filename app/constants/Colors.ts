import { StyleSheet } from 'react-native';

export const Colors = {
  gradientStart: '#6366F1',
  gradientEnd: '#06B6D4',
  white: '#FFFFFF',
  primary: '#4F46E5',
};

export const Colors2 = {
  gradientStart: '#4F46E5',
  gradientEnd: '#22D3EE',
};

export const COLOR = {
  gradientStart: '#6366F1',
  gradientEnd: '#06B6D4',
};

export const gradientBackgroundStyles = StyleSheet.create({
  container: {
    flex: 1,
  },
});

export const gradientButtonStyles = StyleSheet.create({
  button: {
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
    marginVertical: 10,
  },
  buttonText: {
    color: '#FFFFFF',
    fontWeight: 'bold',
    fontSize: 16,
  },
});

export const detailRecipeStyles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginTop: 20,
  },
  backLink: {
    color: '#FFFFFF',
    marginTop: 20,
    fontSize: 16,
    textDecorationLine: 'underline',
  },
});

export const indexStyles = StyleSheet.create({
  container: {
    flex: 1,
  },
  card: {
    flex: 1,
    padding: 20,
  },
  imageWrapper: {
    width: '100%',
    height: 200,
    borderRadius: 16,
    overflow: 'hidden',
    position: 'relative',
  },
  imageFull: {
    width: '100%',
    height: '100%',
  },
  overlay: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    padding: 16,
    backgroundColor: 'rgba(0,0,0,0.5)',
  },
  title: {
    color: '#FFFFFF',
    fontSize: 20,
    fontWeight: 'bold',
  },
  minutes: {
    color: '#FFFFFF',
    fontSize: 14,
  },
  randomText: {
    color: '#000000',
    fontSize: 18,
    fontWeight: 'bold',
    marginTop: 20,
    marginBottom: 10,
  },
});
