export interface StudentProfile {
  name: string;
  age: string;
  gender: string;
  studyBackground: 'Arts' | 'Science' | 'Commerce' | 'Tech' | 'Non-Tech';
  highestQualification: string;
  skillLevel: 'Noob' | 'Beginner' | 'Intermediate';
  careerGoal: 'Red Team' | 'Blue Team' | 'Confused';
  timeCommitment: string; // e.g., "2 hours"
}

export interface Message {
  id: string;
  role: 'user' | 'model' | 'system';
  text: string;
  timestamp: Date;
  isTyping?: boolean;
}

export enum AppState {
  ONBOARDING = 'ONBOARDING',
  CHATTING = 'CHATTING',
}