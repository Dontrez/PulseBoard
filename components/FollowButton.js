import React from 'react';
import { Pressable, Text } from 'react-native';
import { appStyles } from '../styles/appStyles';

export default function FollowButton({ isFollowing, onFollow }) {
  return (
    <Pressable
      onPress={onFollow}
      style={[appStyles.pillButton, isFollowing && appStyles.pillButtonActiveFollow]}
    >
      <Text style={[appStyles.pillButtonText, isFollowing && appStyles.pillButtonTextActive]}>
        {isFollowing ? '✓ Following' : '+ Follow'}
      </Text>
    </Pressable>
  );
}
