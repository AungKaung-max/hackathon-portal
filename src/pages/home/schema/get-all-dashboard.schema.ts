export interface DashboardData {
  averageAttendance: number;
  sessions: Session[];
  students: Student[];
  teachers: Teacher[];
  groups: any
}

export interface Session {
  id: string;
  name: string;
  date: string;
  category: string;
  deliveryType: 'live' | 'online';
  duration: number;
  startTime: string;
  endTime: string;
  moduleLevel: string;
  team: string;
}

export interface Student {
  id: string;
  fullName: string;
  email: string;
  phoneNumber: string;
  status: string;
  imageName: string | null;
  group: {
    id: string;
    name: string;
  };
}


export interface Teacher {
  id: string;
  name: string;
}


export interface Group {
  id: string;
  name: string;
}