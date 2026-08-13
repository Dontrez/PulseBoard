import React, { useState } from 'react';
import { View, Text, TextInput, Pressable } from 'react-native';
import { appStyles } from '../styles/appStyles';

// This component owns ONE piece of local state that only it cares about:
// whether it's currently in "edit mode". That's a good example of keeping
// state at the right level — App.js doesn't need to know about isEditing,
// tempName, or tempBio, because no other component needs them.
//
// The actual profile data (user.name, user.bio) still lives in App.js.
// When the user hits Save, we call the onUpdateUser callback we were given
// as a prop, which is how this component hands the new data back up to
// its parent instead of trying to change the prop directly (props are
// read-only).
export default function EditableProfileSection({ user, onUpdateUser }) {
  const [isEditing, setIsEditing] = useState(false);
  const [tempName, setTempName] = useState(user.name);
  const [tempBio, setTempBio] = useState(user.bio);

  const handleEditPress = () => {
    // Seed the temp fields with the current values every time we enter
    // edit mode, in case the user edited previously and cancelled.
    setTempName(user.name);
    setTempBio(user.bio);
    setIsEditing(true);
  };

  const handleSave = () => {
    onUpdateUser({ name: tempName, bio: tempBio });
    setIsEditing(false);
  };

  const handleCancel = () => {
    setIsEditing(false);
  };

  if (isEditing) {
    return (
      <View style={appStyles.editContainer}>
        <Text style={appStyles.inputLabel}>Name</Text>
        <TextInput
          value={tempName}
          onChangeText={setTempName}
          style={appStyles.textInput}
          placeholder="Enter your name"
        />

        <Text style={appStyles.inputLabel}>Bio</Text>
        <TextInput
          value={tempBio}
          onChangeText={setTempBio}
          style={[appStyles.textInput, appStyles.multilineInput]}
          placeholder="Enter your bio"
          multiline
        />

        <View style={appStyles.editButtonRow}>
          <Pressable style={appStyles.cancelButton} onPress={handleCancel}>
            <Text style={appStyles.cancelButtonText}>Cancel</Text>
          </Pressable>
          <Pressable style={appStyles.saveButton} onPress={handleSave}>
            <Text style={appStyles.saveButtonText}>Save</Text>
          </Pressable>
        </View>
      </View>
    );
  }

  return (
    <View style={appStyles.displayContainer}>
      <Text style={appStyles.name}>{user.name}</Text>
      <Text style={appStyles.bio}>{user.bio}</Text>
      <Pressable style={appStyles.editButton} onPress={handleEditPress}>
        <Text style={appStyles.editButtonText}>Edit Profile</Text>
      </Pressable>
    </View>
  );
}
