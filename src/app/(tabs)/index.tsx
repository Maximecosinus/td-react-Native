import React from 'react';
import { Alert, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context'; // On l'importe d'ici
import CardLocation from '../components/CardLocation';
import CardVehicule from '../components/CardVehicule'; // Importation de notre composant
import CardVoyage from '../components/CardVoyage';

// Nos données
const vehicules = [
  { id: '1', marque: 'Renault', modele: 'Clio V', chevaux: 140, imageUrl: require('../../../assets/images/clio.jpg')},
  { id: '2', marque: 'Peugeot', modele: '208', chevaux: 130, imageUrl: require('../../../assets/images/peugeot.jpg') },
  { id: '3', marque: 'Citroën', modele: 'C3', chevaux: 110, imageUrl: require('../../../assets/images/citroen.jpeg') },
  { id: '4', marque: 'Tesla', modele: 'Model 3', chevaux: 283, imageUrl: require('../../../assets/images/tesla.jpg') },
  { id: '5', marque: 'Volkswagen', modele: 'Golf 8', chevaux: 150, imageUrl: require('../../../assets/images/volkswagen.jpg') },
];

//Données du bloc2
const Lieux = [
    {id: '1', adresse:'Carrefour Nkoabang', ville: 'Yaoundé'},
    {id: '2', adresse:'Santa Lucia barbara', ville: 'Douala'},
    {id: '3', adresse:'Savane 23 terre', ville: 'Buéa'},
    {id: '4', adresse:'Chutes de la falaise', ville: 'Bafoussam'},


];

//Données du bloc4
const voyages = [
  {
    id: '1',
    nomLieu: 'Tour Eiffel',
    ville: 'Paris',
    pays: 'France',
    description: 'Monument emblématique de Paris, la Tour Eiffel offre une vue panoramique imprenable sur la ville lumière. Un incontournable de toute visite.',
    imageUrl: require('../../../assets/images/tour-eiffel.jpg'), // Assurez-vous d'avoir une image correspondante
  },
  {
    id: '2',
    nomLieu: 'Colisée',
    ville: 'Rome',
    pays: 'Italie',
    description: 'Le plus grand amphithéâtre jamais construit dans l\'Empire romain, le Colisée est un témoignage impressionnant de l\'ingénierie et de l\'histoire antique.',
    imageUrl: require('../../../assets/images/colisee.jpeg'), // Et une autre ici
  },
];

const EcranPrincipal = () => {
  const HandleLocationPress =(adresse: string, ville: string) => {
        Alert.alert(
          //Titre de la boite de dialogue
          "Confirmation de destination",
          //Message
          `Vous avez choisi: ${adresse}, ${ville}`,
          //Tableau de boutons
          [
            {
              text: "Annuler",
              onPress: ()=> console.log("L'utilisateur a annulé"),
              style: "cancel"
            },
            {
              text: "Plus tard",
              onPress: ()=> console.log("L'utilisateur a choisi 'plus tard'"),
            },
            {
              text: "S'y rendre",
              onPress: ()=> console.log("L'utilsateur a choisi de s'y rendre"),
            }
          ]
        );
};
  const HandleVisiter = (nomLieu: string) =>{
      Alert.alert(
        //Titre de la boite de dialogue
        "Action 'Visiter' ",
        `Vous avez choisi visiter: ${nomLieu}.`
      )    
};
  const HandleVoirLieu = (nomLieu: string) =>{
      Alert.alert(
        //Titre de la boite de dialogue
        "Action 'Voir Lieu' ",
        `Vous avez choisi de voir le lieu: ${nomLieu}.`
      )    
};
  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView>
      {/* <View style={styles.container}>
        <Text style={styles.header}>Liste de Véhicules</Text>
        <FlatList
          data={vehicules}
          renderItem={({ item }) => (
            <CardVehicule
              marque={item.marque}
              modele={item.modele}
              chevaux={item.chevaux}
              imageUrl={item.imageUrl}
            />
          )}
          keyExtractor={item => item.id}
        />
      </View> */}
      
      <View>
        <Text>Liste de Vehicules</Text>
        {vehicules.map(item =>(
          <CardVehicule
                key={item.id}
                marque={item.marque}
                modele={item.modele}
                chevaux={item.chevaux}
                imageUrl={item.imageUrl}
                />
        ))}
      </View>
      <View>
        <Text style={styles.blocContainer}>Lieux favoris</Text>
        {Lieux.map(item=> (
          <CardLocation
              key={item.id}
              adresse={item.adresse}
              ville={item.ville} 
              onPress={() => HandleLocationPress(item.adresse,item.ville)}
              />
        ))}
      </View>
      <View style={styles.blocContainer}>
          <Text style={styles.header}>Idées de Voyage</Text>
          {voyages.map(item => (
            <CardVoyage
              key={item.id}
              nomLieu={item.nomLieu}
              ville={item.ville}
              pays={item.pays}
              description={item.description}
              imageUrl={item.imageUrl}
              onVisiter={() => HandleVisiter(item.nomLieu)}
              onVoirLieu={() => HandleVoirLieu(item.nomLieu)}
            />
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
    
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#f4f4f4',
  },
  container: {
    flex: 1,
  },
  header: {
    fontSize: 24,
    fontWeight: 'bold',
    margin: 16,
    marginBottom:8,
  },
  blocContainer: {
    marginTop:20,
  }
});

export default EcranPrincipal;