import React from 'react';
import { View, Text } from 'react-native';
import { appStyles } from '../styles/appStyles';

// Everything shown here is DERIVED DATA: App.js computes it fresh from
// state every render (selectedInterestCount) or passes through values
// that are themselves state (followerCount, likeCount). Nothing in this
// component is stored in its own useState — that would risk it getting
// out of sync with the real source of truth.
function getMembershipDuration(joinDateString) {
  const joinDate = new Date(joinDateString);
  const now = new Date();
  const msPerDay = 1000 * 60 * 60 * 24;
  const daysSinceJoining = Math.floor((now - joinDate) / msPerDay);
  const years = Math.floor(daysSinceJoining / 365);
  const months = Math.floor((daysSinceJoining % 365) / 30);

  if (years > 0) {
    return `${years} yr${years > 1 ? 's' : ''} ${months} mo`;
  }
  return `${months} mo`;
}

export default function StatsSection({
  followerCount,
  likeCount,
  selectedInterestCount,
  totalInterestCount,
  joinDate,
}) {
  return (
    <View style={appStyles.statsContainer}>
      <View style={appStyles.statBox}>
        <Text style={appStyles.statNumber}>{followerCount.toLocaleString()}</Text>
        <Text style={appStyles.statLabel}>Followers</Text>
      </View>

      <View style={appStyles.statBox}>
        <Text style={appStyles.statNumber}>{likeCount.toLocaleString()}</Text>
        <Text style={appStyles.statLabel}>Likes</Text>
      </View>

      <View style={appStyles.statBox}>
        <Text style={appStyles.statNumber}>
          {selectedInterestCount}/{totalInterestCount}
        </Text>
        <Text style={appStyles.statLabel}>Interests</Text>
      </View>

      <View style={appStyles.statBox}>
        <Text style={appStyles.statNumber}>{getMembershipDuration(joinDate)}</Text>
        <Text style={appStyles.statLabel}>Member for</Text>
      </View>
    </View>
  );
}
