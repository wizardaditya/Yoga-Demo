export interface Testimonial {
  name: string;
  city: string;
  occupation: string;
  className: string;
  rating: number;
  text: string;
  duration: string;
  avatar: string;
}

export const testimonials: Testimonial[] = [
  {
    name: 'Meera Gupta',
    city: 'Indore',
    occupation: 'Corporate Lawyer',
    className: 'Pranayama & Ashtanga Yoga',
    rating: 5,
    text: 'I came to Praana after years of anxiety and insomnia. Dr. Ramesh\'s pranayama techniques literally changed my life. Within two months, my anxiety reduced by 80%, I sleep better than I have in a decade, and I feel genuinely peaceful for the first time. The studio is peaceful, the teachers are incredibly knowledgeable, and the community is supportive. Praana is not just a yoga studio—it\'s a healing sanctuary.',
    duration: '3 years',
    avatar: 'MG'
  },
  {
    name: 'Arun Verma',
    city: 'Indore',
    occupation: 'Software Engineer',
    className: 'Therapeutic Yoga',
    rating: 5,
    text: 'I had chronic lower back pain from sitting at a desk 10 hours a day. After three months of therapeutic yoga with Dr. Ramesh, I\'m pain-free and stronger than ever. He designed a custom practice that addressed my specific issues. I now understand my body and how to care for it. Praana changed my physical health and gave me confidence in my body again.',
    duration: '18 months',
    avatar: 'AV'
  },
  {
    name: 'Sophia D\'Souza',
    city: 'Indore',
    occupation: 'Marketing Professional',
    className: 'Prenatal Yoga',
    rating: 5,
    text: 'During my pregnancy, I felt anxious about my changing body and unprepared for labor. Sunita\'s prenatal classes made me feel strong, capable, and beautifully pregnant. Her guidance on breathing and birth preparation was invaluable. I had an empowering birth experience, and I credit my yoga practice with much of that. I\'m continuing postpartum yoga and will bring my baby once she\'s older.',
    duration: '2 years',
    avatar: 'SD'
  },
  {
    name: 'Rajesh Kumar',
    city: 'Indore',
    occupation: 'Business Owner',
    className: 'Power Yoga & Hatha Yoga',
    rating: 5,
    text: 'I\'ve never been a flexible person and thought yoga wasn\'t for me. Priya\'s power yoga classes showed me that yoga is strength, not just stretching. In six months, I\'ve built muscle tone I\'m proud of, my stress levels are down, and I actually enjoy moving my body now. The energy in the studio is amazing, and Priya makes every class fun and challenging.',
    duration: '8 months',
    avatar: 'RK'
  },
  {
    name: 'Anjali Chadha',
    city: 'Indore',
    occupation: 'Accountant',
    className: 'Yin Yoga & Yoga Nidra',
    rating: 5,
    text: 'I came to Vikram\'s classes during a very stressful period of my life. His Yin yoga and Sound Healing sessions created a safe space where I could finally relax and cry—releasing emotions I\'d been holding for years. The combinations of gentle poses, sound, and his calming presence is pure magic. My relationships improved because I was finally less stressed. Vikram is a true healer.',
    duration: '3 years',
    avatar: 'AC'
  },
  {
    name: 'Priyanka Nair',
    city: 'Indore',
    occupation: 'Teacher',
    className: 'Kids Yoga',
    rating: 5,
    text: 'My son was hyperactive and anxious in school. Priya\'s kids yoga classes transformed him. He\'s calmer at home, more focused in school, and actually asks to go to yoga now! Priya has such a gift for making yoga fun and engaging for children while teaching them genuine breathing and meditation skills. Parents should know about this class—it\'s life-changing for kids.',
    duration: '1 year',
    avatar: 'PN'
  },
  {
    name: 'Deepak Patel',
    city: 'Indore',
    occupation: 'Fitness Trainer',
    className: 'Vinyasa Flow',
    rating: 5,
    text: 'As a fitness trainer, I thought yoga would be too slow for me. Ananya\'s Vinyasa Flow classes are intense, athletic, and absolutely addictive. The creative sequencing keeps it fresh, the energy is electric, and I\'ve built lean muscle and endurance I didn\'t have before. She\'s the perfect blend of strong and spiritually grounded. Praana is where I come to challenge myself.',
    duration: '2.5 years',
    avatar: 'DP'
  },
  {
    name: 'Divya Nambiar',
    city: 'Indore',
    occupation: 'Journalist',
    className: 'Restorative Yoga',
    rating: 5,
    text: 'I came to Praana completely burnt out from work and relationships. Vikram\'s restorative yoga sessions felt like hitting a reset button on my nervous system. After just three sessions, I could sleep through the night for the first time in months. The props, the silence, his gentle guidance—everything is designed for deep healing. I\'m a completely different person now.',
    duration: '1.5 years',
    avatar: 'DN'
  }
];
