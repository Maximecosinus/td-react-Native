import React from "react";
import { StyleSheet, Text, TouchableOpacity } from "react-native";
// les propriétés que le composant attend recevoir
type CardLocationProps = {
    adresse: string;
    ville: string;
    onPress: () => void;
};

//création du composant
const CardLocation = ({adresse, ville, onPress}: CardLocationProps) =>{
    return (
        <TouchableOpacity style={styles.cardContainer} onPress={onPress}>
            <Text style={styles.adresseText}>{adresse}</Text>
            <Text style={styles.villeText}>{ville}</Text>
        </TouchableOpacity>
    );
};

const styles = StyleSheet.create({
    cardContainer: {
        backgroundColor: '#FFFFFF',
        borderRadius: 10,
        padding: 16,
        marginHorizontal: 16,
        marginVertical: 8,
        elevation: 4,
        shadowColor: '#000',
        shadowOffset: {width: 0, height: 2},
        shadowRadius:3,
    },
    adresseText: {
        fontSize: 18,
        fontWeight: 'bold',
        marginBottom: 4,
    },
    villeText: {
        fontSize: 14,
        color: '#666666'
    },
});

export default CardLocation;