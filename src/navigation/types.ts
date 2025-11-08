import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RouteProp } from '@react-navigation/native';

// Define all possible screens and their parameters
export type RootStackParamList = {
  Home: undefined;
  Events: undefined;
  Forum: undefined;
  Mentorship: undefined;
  SkillExchange: undefined;
  Profile: undefined;
  Credits: undefined;
  Placeholder: { title: string };
};

// Navigation prop types for each screen
export type HomeScreenNavigationProp = NativeStackNavigationProp<
  RootStackParamList,
  'Home'
>;

export type EventsScreenNavigationProp = NativeStackNavigationProp<
  RootStackParamList,
  'Events'
>;

export type ForumScreenNavigationProp = NativeStackNavigationProp<
  RootStackParamList,
  'Forum'
>;

export type MentorshipScreenNavigationProp = NativeStackNavigationProp<
  RootStackParamList,
  'Mentorship'
>;

export type SkillExchangeScreenNavigationProp = NativeStackNavigationProp<
  RootStackParamList,
  'SkillExchange'
>;

export type ProfileScreenNavigationProp = NativeStackNavigationProp<
  RootStackParamList,
  'Profile'
>;

export type CreditsScreenNavigationProp = NativeStackNavigationProp<
  RootStackParamList,
  'Credits'
>;

export type PlaceholderScreenNavigationProp = NativeStackNavigationProp<
  RootStackParamList,
  'Placeholder'
>;

// Route prop types (if needed for accessing route params)
export type HomeScreenRouteProp = RouteProp<RootStackParamList, 'Home'>;
export type EventsScreenRouteProp = RouteProp<RootStackParamList, 'Events'>;
export type ForumScreenRouteProp = RouteProp<RootStackParamList, 'Forum'>;
export type MentorshipScreenRouteProp = RouteProp<RootStackParamList, 'Mentorship'>;
export type SkillExchangeScreenRouteProp = RouteProp<RootStackParamList, 'SkillExchange'>;
export type ProfileScreenRouteProp = RouteProp<RootStackParamList, 'Profile'>;
export type CreditsScreenRouteProp = RouteProp<RootStackParamList, 'Credits'>;
export type PlaceholderScreenRouteProp = RouteProp<RootStackParamList, 'Placeholder'>;