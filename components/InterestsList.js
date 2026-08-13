import React from 'react';
import { View, Text, FlatList } from 'react-native';
import InterestTag from './InterestTag';
import { appStyles } from '../styles/appStyles';

// InterestsList doesn't hold the interests array itself — it receives it
// as a prop from App.js and re-renders automatically whenever that array
// changes. FlatList needs a fixed width per row here, so we render two
// tags per row using `numColumns` for a simple wrapping-chip layout.
export default function InterestsList({ interests, onToggleInterest }) {
  return (
    <View style={appStyles.sectionContainer}>
      <Text style={appStyles.sectionTitle}>Interests</Text>
      <FlatList
        data={interests}
        keyExtractor={(item) => item.id.toString()}
        numColumns={2}
        columnWrapperStyle={appStyles.interestRow}
        scrollEnabled={false}
        renderItem={({ item }) => (
          <InterestTag interest={item} onToggle={() => onToggleInterest(item.id)} />
        )}
      />
    </View>
  );
}
