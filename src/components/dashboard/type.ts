interface Project {
  title: string;
  completed: boolean;
}

interface Preferences {
  theme: string;
  language: string;
}

export interface User {
  id: number;
  name: string;
  userName: string;
  address: string;
  age: number;
  isActive: boolean;
  joinDate?: string;
  skills?: string[];
  salary?: number;
  projects?: Project[];
  email?: string;
  lastLogin?: string;
  department?: string;
  vacationDays?: number;
  phone?: string;
  preferences?: Preferences;
  role?: string;
  teamSize?: number;
  isManager?: boolean;
  education?: string;
  grades?: number[];
  birthDate?: string;
  certifications?: string[];
  status?: string;
  lastPromotion?: string;
  rating?: number;
}

export type BasicUser = Pick<User, 'id' | 'name'>;
// type BasicUser = {
//   id: string;
//   name: string;
// };
