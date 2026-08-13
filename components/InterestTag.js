import React from 'react';
import { Pressable, Text } from 'react-native';
import { appStyles } from '../styles/appStyles';

// A small presentational component for a single interest chip. It doesn't
// know or care how toggling actually works — it just calls onToggle,
// which InterestsList wired up to the real handler from App.js.
export default function InterestTag({ interest, onToggle }) {
  return (
    <Pressable
      onPress={onToggle}
      style={[appStyles.interestTag, interest.selected && appStyles.interestTagSelected]}
    >
      <Text
        style={[
          appStyles.interestTagText,
          interest.selected && appStyles.interestTagTextSelected,
        ]}
      >
        {interest.selected ? '✓ ' : ''}
        {interest.name}
      </Text>
    </Pressable>
  );
}
