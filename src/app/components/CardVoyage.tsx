import React from "react";
import { Image, ImageSourcePropType, StyleSheet, Text, TouchableOpacity, View } from "react-native";

// tout les attributs dont carte aura besoin
type CardVoyageProps = {
    nomLieu: string;
    ville: string;
    pays: string;
    description: string;
    imageUrl: ImageSourcePropType;
    onVisiter: () => void;
    onVoirLieu: () => void;
};

//On définit le composant
const CardVoyage = (props: CardVoyageProps) =>{
    return (
    <View style={styles.cardContainer}>
      <Image source={props.imageUrl} style={styles.image} />
      <View style={styles.contentContainer}>
        <Text style={styles.title}>{props.nomLieu}</Text>
        <Text style={styles.subtitle}>{props.ville}, {props.pays}</Text>
        <Text style={styles.description}>{props.description}</Text>
      </View>
      <View style={styles.buttonContainer}>
        <TouchableOpacity style={styles.buttonSecondary} onPress={props.onVoirLieu}>
          <Text style={styles.buttonTextSecondary}>Voir le lieu</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.buttonPrimary} onPress={props.onVisiter}>
          <Text style={styles.buttonTextPrimary}>Visiter</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  // Style de la carte principale
  cardContainer: {
    backgroundColor: 'white',
    borderRadius: 12,
    marginHorizontal: 16,
    marginVertical: 12,
    elevation: 5,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
  },
  // Style de l'image
  image: {
    width: '100%', // Prend 100% de la largeur de son parent (la carte)
    height: 180,
    borderTopLeftRadius: 12, // Pour que les coins arrondis de l'image correspondent à ceux de la carte
    borderTopRightRadius: 12,
  },
  // Style du conteneur de texte
  contentContainer: {
    padding: 16, // Espace entre le texte et les bords de la carte
  },
  title: {
    fontSize: 22,
    fontWeight: 'bold',
  },
  subtitle: {
    fontSize: 16,
    color: '#888',
    marginBottom: 12, // Espace sous le sous-titre
  },
  description: {
    fontSize: 14,
    color: '#333',
    lineHeight: 20, // Espace entre les lignes de la description
  },
  // Style du conteneur des boutons
  buttonContainer: {
    flexDirection: 'row',     // Aligne les boutons horizontalement
    justifyContent: 'flex-end', // Pousse les boutons vers la droite
    paddingHorizontal: 16,    // Espace sur les côtés
    paddingBottom: 16,        // Espace en bas
  },
  // Style du bouton "Visiter" (principal)
  buttonPrimary: {
    backgroundColor: '#007BFF',
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 8,
    marginLeft: 10, // Espace entre les deux boutons
  },
  buttonTextPrimary: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 16,
  },
  // Style du bouton "Voir le lieu" (secondaire)
  buttonSecondary: {
    backgroundColor: '#E9E9E9',
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 8,
  },
  buttonTextSecondary: {
    color: '#333',
    fontWeight: 'bold',
    fontSize: 16,
  },
});

export default CardVoyage;