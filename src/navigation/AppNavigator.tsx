import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { HomeScreen } from "../screens/HomeScreen";
import { EventsScreen } from "../screens/EventsScreen";
import { ForumScreen } from "../screens/ForumScreen";
import { MentorshipScreen } from "../screens/MentorshipScreen";
import { PlaceholderScreen } from "../screens/PlaceholderScreen";
import { ProfileScreen } from "../screens/ProfileScreen";
import { SkillExchangeScreen } from "../screens/SkillExchangeScreen";
import { CreditsScreen } from "../screens/CreditsScreen";
import { RootStackParamList } from "./types";
import { Screen } from "../types";

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function AppNavigator() {
  const handleNavigate = (screen: Screen) => {
    // This will be handled by navigation.navigate in individual screens
    console.log('Navigate to:', screen);
  };

  return (
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName="Home"
        screenOptions={{
          headerStyle: {
            backgroundColor: '#FF6B35',
          },
          headerTintColor: '#fff',
          headerTitleStyle: {
            fontWeight: 'bold',
          },
        }}
      >
        <Stack.Screen 
          name="Home"
          options={{ headerShown: false }}
        >
          {(props) => <HomeScreen {...props} onNavigate={handleNavigate} />}
        </Stack.Screen>
        
        <Stack.Screen 
          name="Events" 
          component={EventsScreen}
          options={{ title: 'Campus Events' }}
        />
        
        <Stack.Screen 
          name="Forum" 
          component={ForumScreen}
          options={{ title: 'Community Forum' }}
        />
        
        <Stack.Screen 
          name="Mentorship" 
          component={MentorshipScreen}
          options={{ title: 'Mentorship' }}
        />
        
        <Stack.Screen 
          name="SkillExchange" 
          component={SkillExchangeScreen}
          options={{ title: 'Skill Exchange' }}
        />
        
        <Stack.Screen 
          name="Profile" 
          component={ProfileScreen}
          options={{ title: 'My Profile' }}
        />
        
        <Stack.Screen 
          name="Credits" 
          component={CreditsScreen}
          options={{ title: 'Tea/Coffee Credits' }}
        />
        
        <Stack.Screen 
          name="Placeholder"
          options={({ route }) => ({ 
            title: route.params?.title || 'Coming Soon' 
          })}
        >
          {({ route }) => (
            <PlaceholderScreen title={route.params?.title || 'Coming Soon'} />
          )}
        </Stack.Screen>
      </Stack.Navigator>
    </NavigationContainer>
  );
}