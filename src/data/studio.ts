export interface StudioInfo {
  name: string;
  tagline: string;
  founded: number;
  city: string;
  state: string;
  zipCode: string;
  address: string;
  phones: string[];
  email: string;
  whatsapp: string;
  social: { instagram: string; youtube: string; facebook: string };
  hours: { weekday: string; saturday: string; sunday: string };
  stats: { students: string; graduates: string; years: string; styles: string; instructors: string; rating: string; reviews: string };
}

export const studioInfo: StudioInfo = {
  name: 'Praana Yoga Studio',
  tagline: 'Breathe. Move. Transform.',
  founded: 2009,
  city: 'Indore',
  state: 'Madhya Pradesh',
  zipCode: '452010',
  address: '404, Vijay Nagar Main Road, Indore',
  phones: ['+91-9876543210', '+91-0731-4200100'],
  email: 'namaste@praanayoga.in',
  whatsapp: '+91-9876543210',
  social: {
    instagram: 'https://instagram.com/praanayoga.indore',
    youtube: 'https://youtube.com/PraanaYogaStudio',
    facebook: 'https://facebook.com/PraanaYogaIndore',
  },
  hours: {
    weekday: '5:30 AM – 9:00 PM',
    saturday: '5:30 AM – 9:00 PM',
    sunday: '6:00 AM – 12:00 PM',
  },
  stats: {
    students: '3,200+',
    graduates: '680+',
    years: '15+',
    styles: '12',
    instructors: '5',
    rating: '4.9/5',
    reviews: '740',
  },
};
