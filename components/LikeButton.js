import React from 'react';
import { Pressable, Text } from 'react-native';
import { appStyles } from '../styles/appStyles';

// Fully "controlled" by its parent: LikeButton has no state of its own.
// It just displays whatever isLiked/likeCount it was given, and reports
// taps back up via the onLike callback. This makes it easy to reuse and
// easy to test — its output only ever depends on its props.
export default function LikeButton({ isLiked, likeCount, onLike }) {
  return (
    <Pressable
      onPress={onLike}
      style={[appStyles.pillButton, isLiked && appStyles.pillButtonActiveLike]}
    >
      <Text style={[appStyles.pillButtonText, isLiked && appStyles.pillButtonTextActive]}>
        {isLiked ? '❤️' : '♡'} {likeCount} Likes
      </Text>
    </Pressable>
  );
}
