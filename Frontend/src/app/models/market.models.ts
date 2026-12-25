export type Role = 'customer' | 'provider' | 'admin' | 'owner';
export type Permission = 'users' | 'projects' | 'catalog' | 'reviews' | 'settings';
export type ProjectStatus = 'open' | 'selected' | 'active' | 'completed' | 'cancelled';
export type RequestState = 'pending' | 'accepted' | 'declined';

export interface Person {
  id: string;
  name: string;
  role: Role;
  city?: string;
  bio?: string;
  paused?: boolean;
  notices?: boolean;
  permissions?: Permission[];
}

export interface Category {
  id: string;
  name: string;
  jobs: string[];
  icon: string;
}

export interface Provider {
  id: string;
  title: string;
  category: string;
  price: number;
  experience: number;
  active: boolean;
  skills: string;
  works: string[];
}

export interface Attachment {
  name: string;
  url: string;
  image: boolean;
}

export interface Project {
  id: string;
  owner: string;
  title: string;
  text: string;
  category: string;
  specialty: string;
  amount: number;
  currency: string;
  days: number;
  location: string;
  at: number;
  status: ProjectStatus;
  attachments: Attachment[];
  accepted?: string;
}

export interface Offer {
  id: string;
  project: string;
  provider: string;
  amount: number;
  days: number;
  text: string;
  details: string;
}

export interface Message {
  id: string;
  from: string;
  text: string;
  at: number;
  attachment?: Attachment;
}

export interface Thread {
  id: string;
  members: [string, string];
  messages: Message[];
  seen: Record<string, number>;
}

export interface Review {
  id: string;
  from: string;
  to: string;
  project: string;
  stars: number;
  text: string;
  reported?: boolean;
}

export interface ServiceRequest {
  id: string;
  from: string;
  to: string;
  text: string;
  state: RequestState;
}

export interface PlatformSettings {
  name: string;
  contact: string;
  accepting: boolean;
}

export interface Market {
  people: Person[];
  categories: Category[];
  providers: Provider[];
  projects: Project[];
  offers: Offer[];
  threads: Thread[];
  favorites: Record<string, string[]>;
  reviews: Review[];
  requests: ServiceRequest[];
  settings: PlatformSettings;
}
