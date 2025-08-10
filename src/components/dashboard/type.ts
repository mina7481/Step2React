interface Address {
  city: string;
  street: string;
}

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
  age: number;
  isActive: boolean;
  joinDate?: string;
  skills?: string[];
  address?: Address;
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

