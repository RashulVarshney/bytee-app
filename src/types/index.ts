export type Screen = 'Home' | 'SkillExchange' | 'Mentorship' | 'Events' | 'Profile';

export type SkillCategory = 'Tech' | 'Career' | 'Academics' | 'Soft Skills';

export interface Skill {
  id: string;
  category: SkillCategory;
  title: string;
  author: string;
  rating: number;
  duration: string;
  description: string;
}

export interface NavTab {
  id: Screen;
  icon: any; // lucide-react icon component
  label: string;
}

export interface Mentor {
  id: string;
  name: string;
  title: string;
  category: MentorCategory;
  rating: number;
  sessionsCompleted: number;
  expertise: string[];
  bio: string;
  avatar?: string;
}

export type MentorCategory = 'Career Guidance' | 'Academic Support' | 'Project Help' | 'Soft Skills';

export interface Event {
  id: string;
  title: string;
  type: EventType;
  date: string;
  time: string;
  location: string;
  organizer: string;
  attendees: number;
  maxAttendees: number;
  description: string;
  tags: string[];
}

export type EventType = 'Workshop' | 'Meetup' | 'Study Group' | 'Hackathon' | 'Social';

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  college: string;
  year: string;
  major: string;
  bio: string;
  chaiCredits: number;
  skillsOffered: string[];
  skillsRequested: string[];
  stats: {
    sessionsCompleted: number;
    rating: number;
    reviewsCount: number;
    joined: string;
  };
}

export interface Activity {
  id: string;
  type: 'skill' | 'mentorship' | 'event';
  title: string;
  date: string;
  credits: number;
}