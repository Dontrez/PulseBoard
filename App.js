import React, { useState } from 'react';
import { SafeAreaView, ScrollView, View } from 'react-native';

import ProfileHeader from './components/ProfileHeader';
import EditableProfileSection from './components/EditableProfileSection';
import LikeButton from './components/LikeButton';
import FollowButton from './components/FollowButton';
import InterestsList from './components/InterestsList';
import StatsSection from './components/StatsSection';
import { appStyles } from './styles/appStyles';

// ---------------------------------------------------------------------------
// App.js is the "parent" component. It is the single source of truth for
// every piece of data that can change (state). Child components never own
// this data themselves — they receive it as props and, when the user
// interacts with them, they call a callback function (also passed as a
// prop) so that App.js can update its own state. When state updates here,
// React re-renders App.js and every child that depends on the changed data,
// which is how the UI stays in sync with the data.
// ---------------------------------------------------------------------------

export default function App() {
  // 1) User profile object — one useState call holding several related fields.
  const [user, setUser] = useState({
    name: 'Sarah Chen',
    bio: 'Product Designer | Coffee Lover',
    avatar: 'https://i.pravatar.cc/300?img=47',
    email: 'sarah@example.com',
    location: 'San Francisco, CA',
    jobTitle: 'Senior Product Designer',
    joinDate: '2022-03-14', // used later for "membership duration" derived data
  });

  // 2) Like state — a boolean flag plus the running count it affects.
  const [isLiked, setIsLiked] = useState(false);
  const [likeCount, setLikeCount] = useState(342);

  // 3) Follow state — same pattern as likes: a flag plus a count.
  const [isFollowing, setIsFollowing] = useState(false);
  const [followerCount, setFollowerCount] = useState(1250);

  // 4) Interests — an array of objects, each with its own `selected` flag.
  const [interests, setInterests] = useState([
    { id: 1, name: 'JavaScript', selected: false },
    { id: 2, name: 'React Native', selected: true },
    { id: 3, name: 'UI Design', selected: false },
    { id: 4, name: 'TypeScript', selected: true },
    { id: 5, name: 'Photography', selected: false },
    { id: 6, name: 'Coffee', selected: true },
    { id: 7, name: 'Hiking', selected: false },
    { id: 8, name: 'Product Strategy', selected: false },
  ]);

  // --- Handlers: functions that know HOW to update state. Children never
  // update state directly — they just call these handlers. ---------------

  const handleLike = () => {
    // Toggle the boolean, and nudge the counter up or down to match.
    setIsLiked(!isLiked);
    setLikeCount(isLiked ? likeCount - 1 : likeCount + 1);
  };

  const handleFollow = () => {
    setIsFollowing(!isFollowing);
    setFollowerCount(isFollowing ? followerCount - 1 : followerCount + 1);
  };

  const handleUpdateUser = (updatedFields) => {
    // Spread the existing user object so we don't lose fields the child
    // component didn't touch (e.g. editing only `name` keeps `bio` intact).
    setUser((prevUser) => ({ ...prevUser, ...updatedFields }));
  };

  const toggleInterest = (interestId) => {
    // Never mutate the array directly — map() returns a brand-new array,
    // which is what tells React the state actually changed.
    setInterests((prevInterests) =>
      prevInterests.map((interest) =>
        interest.id === interestId
          ? { ...interest, selected: !interest.selected }
          : interest
      )
    );
  };

  // --- Derived data: calculated on every render from the state above.
  // These are NOT stored in their own useState — they're just plain
  // variables computed from state, so they're always guaranteed to be
  // in sync with it. ---------------------------------------------------
  const selectedInterestCount = interests.filter((i) => i.selected).length;

  return (
    <SafeAreaView style={appStyles.safeArea}>
      <ScrollView
        contentContainerStyle={appStyles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <ProfileHeader user={user} />

        <EditableProfileSection user={user} onUpdateUser={handleUpdateUser} />

        <View style={appStyles.actionRow}>
          <LikeButton isLiked={isLiked} likeCount={likeCount} onLike={handleLike} />
          <FollowButton isFollowing={isFollowing} onFollow={handleFollow} />
        </View>

        <StatsSection
          followerCount={followerCount}
          likeCount={likeCount}
          selectedInterestCount={selectedInterestCount}
          totalInterestCount={interests.length}
          joinDate={user.joinDate}
        />

        <InterestsList interests={interests} onToggleInterest={toggleInterest} />
      </ScrollView>
    </SafeAreaView>
  );
}
