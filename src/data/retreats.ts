export type EventType = 'retreat' | 'workshop' | 'event';

export interface Retreat {
  slug: string;
  title: string;
  type: EventType;
  duration: string;
  location: string;
  leadInstructors: string[];
  capacity: number;
  spotsLeft: number;
  description: string;
  inclusions: string[];
  price: number;
  date: string;
}

export const retreats: Retreat[] = [
  {
    slug: 'coorg-retreat',
    title: 'Weekend Yoga & Meditation Retreat — Coorg',
    type: 'retreat',
    duration: '3 days / 2 nights',
    location: 'Coorg, Karnataka',
    leadInstructors: ['Dr. Ramesh Joshi', 'Ananya Sharma'],
    capacity: 18,
    spotsLeft: 8,
    description: `Escape to the misty hills of Coorg for a transformative weekend retreat. This intimate 3-day yoga and meditation intensive is designed to deepen your practice, connect with nature, and rejuvenate your mind, body, and spirit.\n\nMorning sessions focus on dynamic Ashtanga and Vinyasa practices guided by our expert instructors. Afternoons include guided nature walks through lush coffee plantations, creating a unique bridge between yoga practice and the natural world. Evenings feature restorative yoga, meditation, and kirtan (chanting) sessions in the peaceful forest setting.\n\nThe retreat accommodates a maximum of 18 participants, ensuring an intimate, personalized experience. All meals are vegetarian, locally sourced, and lovingly prepared to nourish your body during this intensive practice. Comfortable rooms in a traditional plantation estate provide the perfect setting for rest and integration.\n\nThis retreat is suitable for all levels—from beginners seeking introduction to intensive practice to advanced practitioners deepening their spiritual journey.`,
    inclusions: [
      'Comfortable accommodation in shared rooms',
      'All vegetarian meals (breakfast, lunch, dinner, and snacks)',
      'Yoga materials and props',
      'Guided jungle walks and nature immersion',
      'Kirtan and meditation sessions',
      'Welcome and closing ceremonies',
      'Retreat manual and practice guides'
    ],
    price: 12500,
    date: '2025-08-15'
  },
  {
    slug: 'rishikesh-journey',
    title: 'Himalayan Yoga Journey — Rishikesh',
    type: 'retreat',
    duration: '7 days',
    location: 'Rishikesh, Uttarakhand',
    leadInstructors: ['Dr. Ramesh Joshi'],
    capacity: 12,
    spotsLeft: 5,
    description: `Experience the spiritual heart of yoga at the source. Rishikesh, nestled on the banks of the sacred Ganges River, is known as the "Yoga Capital of the World." This 7-day immersive retreat takes you deep into the roots of traditional yoga practice with Dr. Ramesh Joshi, one of India's most respected yoga teachers.\n\nYou'll wake before dawn for Ashtanga practice as the sun rises over the Himalayas. Midday sessions explore the philosophy and science of yoga through studying texts like the Yoga Sutras. Evenings feature Yin yoga, restorative poses, and guided meditation by the Ganges.\n\nBeyond the studio, you'll participate in Aarti (fire ceremony) on the river bank, visit sacred temples, and have opportunities for personal practice and self-reflection. The supportive community of fellow seekers creates a powerful container for deep transformation.\n\nThis retreat is moderately intensive and best suited for those with some yoga experience, though beginners with dedication are welcome. The combination of dedicated practice, sacred geography, and expert guidance creates the conditions for profound spiritual awakening.`,
    inclusions: [
      'Ashram accommodation (private room)',
      'Vegetarian meals prepared by experienced cooks',
      'Daily yoga and meditation sessions',
      'One private philosophy session with Dr. Ramesh',
      'Aarti ceremony experiences',
      'Temple visits and sacred site tours',
      'Yoga scriptures study materials',
      'Certificate of completion'
    ],
    price: 28000,
    date: '2025-09-20'
  },
  {
    slug: 'womens-wellness',
    title: 'Women\'s Wellness Weekend — Indore Studio',
    type: 'workshop',
    duration: '2 days',
    location: 'Praana Yoga Studio, Indore',
    leadInstructors: ['Sunita Agarwal'],
    capacity: 20,
    spotsLeft: 14,
    description: `A rejuvenating weekend designed specifically for women's health and wellness. This workshop explores yoga's profound benefits for women at every stage of life—from supporting menstrual health and fertility, through pregnancy and postpartum recovery, to navigating menopause with grace and vitality.\n\nSaturday morning begins with gentle yoga practices tailored to hormonal cycles, followed by an informative talk on Ayurveda and women's health. You'll learn about your unique constitution (dosha) and how to support your health through diet, lifestyle, and practice.\n\nAfternoon includes deep hip-opening practices and a restorative session specifically designed to release stored emotions and tension. Saturday evening features a nourishing dinner and guided meditation.\n\nSunday morning includes personalized consultations where Sunita assesses your individual needs and provides custom practice recommendations. The workshop concludes with a full community celebration of women's strength and wisdom.\n\nThis intimate gathering creates a safe, nurturing space where women can share, learn, and support each other.`,
    inclusions: [
      'Yoga sessions morning and afternoon',
      'Ayurveda and women\'s health workshop',
      'Vegetarian meals and refreshments',
      'Personalized health consultation',
      'Women\'s wellness workbook',
      'Audio recordings of meditations',
      'Certificate of participation'
    ],
    price: 4500,
    date: '2025-07-12'
  },
  {
    slug: 'pranayama-masterclass',
    title: 'Pranayama Masterclass',
    type: 'workshop',
    duration: '1 day (6 hours)',
    location: 'Praana Yoga Studio, Indore',
    leadInstructors: ['Dr. Ramesh Joshi'],
    capacity: 25,
    spotsLeft: 18,
    description: `An intensive exploration of Pranayama—the yoga of breath—with one of India's leading Pranayama teachers. This 6-hour masterclass takes you through seven essential breathing techniques, from foundational practices to advanced variations.\n\nDr. Ramesh will teach you the precise mechanics of each breath technique, its specific benefits, contraindications, and how to sequence practices for optimal results. You'll learn how pranayama directly influences the nervous system, emotions, and subtle energy (prana) in the body.\n\nThe morning focuses on cleansing and energizing techniques (Kapalabhati, Bhastrika). Midday includes balancing practices (Nadi Shodhana, Alternate Nostril Breathing). Afternoon explores subtle and advanced techniques with profound effects on consciousness and healing.\n\nEach technique is practiced extensively under expert guidance, allowing you to experience the direct effects and develop proper skill. This masterclass is perfect for yoga teachers wanting to deepen their understanding of pranayama, and for serious students seeking to accelerate their spiritual progress through breath work.`,
    inclusions: [
      'Six hours of intensive pranayama instruction',
      'Detailed handout with all techniques and variations',
      'Vegetarian lunch and refreshments',
      'Personal adjustments and guidance',
      'Recording of sessions for home review',
      'Certificate of completion',
      'Access to private Q&A session with Dr. Ramesh'
    ],
    price: 2200,
    date: '2025-07-27'
  },
  {
    slug: 'full-moon-meditation',
    title: 'Monthly Full Moon Meditation Circle',
    type: 'event',
    duration: '90 minutes',
    location: 'Praana Yoga Studio, Indore',
    leadInstructors: ['Vikram Mehta'],
    capacity: 30,
    spotsLeft: 25,
    description: `Join us for a special monthly gathering under the full moon to experience the transformative power of group meditation. The full moon has been honored for millennia as a time of heightened energy, introspection, and collective healing.\n\nVikram Mehta, our sound healing specialist, guides this 90-minute meditation journey with the support of singing bowls, gongs, and ambient music. The session begins with gentle yoga to prepare the body, followed by guided meditation that takes you into deep relaxation and inner silence.\n\nThe practice is enhanced by the amplified prana of the full moon and the collective energy of the group. Participants often report vivid visions, emotional releases, and profound peace. The session concludes with traditional kirtan (call and response chanting) and chai tea served in the moonlight.\n\nThis monthly circle creates a sacred community space where practitioners support each other's spiritual growth. No prior meditation experience necessary—all are welcome to participate at their own depth.`,
    inclusions: [
      'Gentle preparatory yoga',
      'Guided full moon meditation',
      'Sound healing with instruments',
      'Kirtan session',
      'Organic chai tea and light snacks',
      'Comfortable meditation cushions and props',
      'Group energy and community connection'
    ],
    price: 500,
    date: '2025-07-10'
  }
];
