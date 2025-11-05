export interface Alert {
  id: string;
  type: 'Fall' | 'Low Activity' | 'Bathroom Frequency' | 'Sleep Disruption' | 'Missed Medication';
  priority: 'High' | 'Medium' | 'Low';
  timestamp: string;
  description: string;
  seniorName: string;
  location: string;
  coordinates: { lat: number; lng: number };
  acknowledged: boolean;
  impact: string;
}

export interface ActivityData {
  date: string;
  roomVisits: number;
  bathroomVisits: number;
  kitchenVisits: number;
  steps: number;
}

export interface Senior {
  id: string;
  name: string;
  age: number;
  status: 'wellness' | 'warning' | 'critical';
  wellnessScore: number;
  location: string;
  lastActivity: string;
  alerts: string[];
  vitals: {
    heartRate: number;
    steps: number;
    sleep: number;
  };
}

export const mockAlerts: Alert[] = [
  {
    id: '1',
    type: 'Fall',
    priority: 'High',
    timestamp: '2024-01-15 14:32',
    description: 'Fall detected in bathroom. No movement for 3 minutes.',
    seniorName: 'Margaret Thompson',
    location: 'Bathroom, Home',
    coordinates: { lat: 37.7749, lng: -122.4194 },
    acknowledged: false,
    impact: 'Immediate attention required. Senior may be injured and unable to get up.'
  },
  {
    id: '2',
    type: 'Bathroom Frequency',
    priority: 'Medium',
    timestamp: '2024-01-15 10:15',
    description: 'Unusual bathroom visits (12 times in last 6 hours)',
    seniorName: 'Robert Chen',
    location: 'Home',
    coordinates: { lat: 37.7849, lng: -122.4094 },
    acknowledged: false,
    impact: 'May indicate UTI or digestive issues. Schedule check-up recommended.'
  },
  {
    id: '3',
    type: 'Low Activity',
    priority: 'Medium',
    timestamp: '2024-01-15 08:00',
    description: 'No movement detected outside bedroom for 18 hours',
    seniorName: 'Dorothy Williams',
    location: 'Bedroom, Home',
    coordinates: { lat: 37.7649, lng: -122.4294 },
    acknowledged: true,
    impact: 'Possible illness or depression. Wellness check recommended.'
  },
  {
    id: '4',
    type: 'Sleep Disruption',
    priority: 'Low',
    timestamp: '2024-01-14 23:45',
    description: 'Woke up 5 times during night (baseline: 1-2 times)',
    seniorName: 'Margaret Thompson',
    location: 'Bedroom, Home',
    coordinates: { lat: 37.7749, lng: -122.4194 },
    acknowledged: true,
    impact: 'May affect daily energy levels. Monitor for pattern.'
  },
  {
    id: '5',
    type: 'Missed Medication',
    priority: 'High',
    timestamp: '2024-01-14 20:00',
    description: 'Evening medication not taken (smart pill dispenser)',
    seniorName: 'Robert Chen',
    location: 'Home',
    coordinates: { lat: 37.7849, lng: -122.4094 },
    acknowledged: false,
    impact: 'Critical for chronic condition management. Follow-up required.'
  }
];

export const mockActivityData: ActivityData[] = [
  { date: '2024-01-08', roomVisits: 45, bathroomVisits: 6, kitchenVisits: 8, steps: 3200 },
  { date: '2024-01-09', roomVisits: 52, bathroomVisits: 7, kitchenVisits: 9, steps: 3800 },
  { date: '2024-01-10', roomVisits: 48, bathroomVisits: 6, kitchenVisits: 7, steps: 3500 },
  { date: '2024-01-11', roomVisits: 38, bathroomVisits: 5, kitchenVisits: 6, steps: 2900 },
  { date: '2024-01-12', roomVisits: 42, bathroomVisits: 8, kitchenVisits: 8, steps: 3100 },
  { date: '2024-01-13', roomVisits: 35, bathroomVisits: 12, kitchenVisits: 5, steps: 2200 },
  { date: '2024-01-14', roomVisits: 28, bathroomVisits: 14, kitchenVisits: 4, steps: 1800 }
];

export const mockSeniors: Senior[] = [
  {
    id: '1',
    name: 'Margaret Thompson',
    age: 78,
    status: 'warning',
    wellnessScore: 85,
    location: 'Home',
    lastActivity: '5 min ago',
    alerts: ['Fall detected 4 hours ago'],
    vitals: {
      heartRate: 72,
      steps: 3240,
      sleep: 7.5
    }
  },
  {
    id: '2',
    name: 'Robert Chen',
    age: 82,
    status: 'warning',
    wellnessScore: 68,
    location: 'Home',
    lastActivity: '45 min ago',
    alerts: ['Unusual bathroom frequency', 'Missed medication'],
    vitals: {
      heartRate: 78,
      steps: 1820,
      sleep: 6.2
    }
  },
  {
    id: '3',
    name: 'Dorothy Williams',
    age: 75,
    status: 'wellness',
    wellnessScore: 92,
    location: 'Garden',
    lastActivity: '2 min ago',
    alerts: [],
    vitals: {
      heartRate: 68,
      steps: 4560,
      sleep: 8.1
    }
  }
];

export const mockUser = {
  username: 'caregiver',
  password: '1234',
  name: 'Jane Caregiver',
  email: 'jane@eldercare.com'
};
