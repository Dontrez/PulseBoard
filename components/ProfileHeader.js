import React from 'react';
import { View, Text, Image } from 'react-native';
import { appStyles } from '../styles/appStyles';

// ProfileHeader is a purely "display" component — it receives the user
// object as a prop and just renders it. It never changes state itself,
// so it doesn't need any callbacks. Editing the name/bio is handled by
// EditableProfileSection instead, to keep this component simple.
export default function ProfileHeader({ user }) {
  return (
    <View style={appStyles.headerContainer}>
      <Image source={{ uri: user.avatar }} style={appStyles.avatar} />
      <Text style={appStyles.jobTitle}>{user.jobTitle}</Text>
      <Text style={appStyles.location}>📍 {user.location}</Text>
      <Text style={appStyles.email}>{user.email}</Text>
    </View>
  );
}
