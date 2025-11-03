import React from 'react';
import { View, Text, Image, StyleSheet, ScrollView } from 'react-native';
import { RouteProp, useRoute } from '@react-navigation/native';
import usePokemonDetail from '../hooks/usePokemonDetails';
import LoadingSpinner from '../components/LoadingSpinner';

type RootStackParamList = {
  Home: undefined;
  Detail: { id: number };
};

type DetailScreenRouteProp = RouteProp<RootStackParamList, 'Detail'>;

const DetailScreen: React.FC = () => {
  const route = useRoute<DetailScreenRouteProp>();
  const { id } = route.params;
  const { pokemon, loading, error } = usePokemonDetail(id);

  if (loading) return <LoadingSpinner />;
  if (error) {
    return (
      <View style={styles.center}>
        <Text>{error}</Text>
      </View>
    );
  }

  return (
    <ScrollView style={styles.container}>
      <Image source={{ uri: pokemon?.image }} style={styles.image} />
      <Text style={styles.title}>{pokemon?.name}</Text>
      <Text>Altura: {pokemon?.height} dm</Text>
      <Text>Peso: {pokemon?.weight} hg</Text>
      <Text>Tipos: {pokemon?.types.join(', ')}</Text>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
  },
  image: {
    width: 200,
    height: 200,
    alignSelf: 'center',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    textAlign: 'center',
    marginVertical: 10,
  },
  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
});

export default DetailScreen;