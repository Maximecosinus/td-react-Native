import React from 'react';
import { Image, ImageSourcePropType, StyleSheet, Text, View } from 'react-native';

// Définition des propriétés que le composant attend
type CardVehiculeProps = {
  marque: string;
  modele: string;
  chevaux: number;
  imageUrl: ImageSourcePropType;
};

// Création du composant
const CardVehicule = ({ marque, modele, chevaux, imageUrl }: CardVehiculeProps) => {
  return (
    <View style={styles.cardContainer}>
      <Image source={imageUrl} style={styles.image} />
      <View style={styles.textContainer}>
        <Text style={styles.title}>{marque} {modele}</Text>
        <Text style={styles.subtitle}>{chevaux} chevaux</Text>
      </View>
    </View>
  );
};

// Définition du style pour le composant
const styles = StyleSheet.create({
  cardContainer: {
    backgroundColor: 'white',
    borderRadius: 8,
    padding: 15,
    marginVertical: 8,
    marginHorizontal: 16,
    flexDirection: 'row',
    alignItems: 'center',
    elevation: 3, // Ombre sur Android
    shadowColor: '#000', // Ombre sur iOS
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  image: {
    width: 70,
    height: 70,
    borderRadius: 8,
    marginRight: 15,
  },
  textContainer: {
    flex: 1,
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  subtitle: {
    fontSize: 14,
    color: 'gray',
  },
});

export default CardVehicule;