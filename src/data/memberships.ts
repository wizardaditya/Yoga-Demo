export interface MembershipTier {
  id: string;
  name: string;
  duration: string;
  price: number;
  pricePerClass: number;
  isPopular: boolean;
  benefits: string[];
}

export interface AddOnPass {
  id: string;
  name: string;
  description: string;
  classes: number;
  validDays: number;
  price: number;
  pricePerClass: number;
}

export const membershipTiers: MembershipTier[] = [
  {
    id: 'drop-in',
    name: 'Drop-In Class',
    duration: 'Per class',
    price: 499,
    pricePerClass: 499,
    isPopular: false,
    benefits: [
      'Any single class',
      'Any style or instructor',
      'No commitment required',
      'Mat rental ₹50 extra',
      'Attend at your own pace',
      'Perfect for trying classes'
    ],
  },
  {
    id: 'monthly',
    name: 'Monthly Unlimited',
    duration: '30 days',
    price: 1999,
    pricePerClass: 0,
    isPopular: true,
    benefits: [
      'Unlimited group classes',
      '1 free workshop per month',
      'Online recording access (7 days)',
      'Priority booking for studio events',
      'Access during studio hours',
      'Priority spot reservation',
    ],
  },
  {
    id: 'quarterly',
    name: 'Quarterly Unlimited',
    duration: '90 days',
    price: 4999,
    pricePerClass: 0,
    isPopular: false,
    benefits: [
      'Everything in Monthly',
      '1 free private session',
      '10% discount on retreats & workshops',
      'Priority Teacher Training Course booking',
      'Extended online access (30 days)',
      'Complimentary body assessment',
    ],
  },
  {
    id: 'annual',
    name: 'Annual Membership',
    duration: '365 days',
    price: 16999,
    pricePerClass: 0,
    isPopular: false,
    benefits: [
      'Everything in Quarterly',
      '3 free private sessions',
      '20% discount on retreats and TTC',
      'Personalized practice plan review',
      'Free guest passes (4 per year)',
      'Priority access to new programs',
    ],
  },
];

export const addOnPasses: AddOnPass[] = [
  {
    id: 'class-pack-10',
    name: '10-Class Pack',
    description: 'Flexible 10 classes to use anytime',
    classes: 10,
    validDays: 90,
    price: 4200,
    pricePerClass: 420,
  },
  {
    id: 'private-session-60',
    name: 'Private Session (60 minutes)',
    description: 'One-on-one personalized yoga session',
    classes: 1,
    validDays: 30,
    price: 1800,
    pricePerClass: 1800,
  },
  {
    id: 'private-session-pack-5',
    name: 'Private Session Pack (5 sessions)',
    description: 'Five 60-minute personalized sessions',
    classes: 5,
    validDays: 90,
    price: 8000,
    pricePerClass: 1600,
  },
  {
    id: 'therapeutic-yoga-90',
    name: 'Therapeutic Yoga (90 minutes)',
    description: 'Specialized session for specific health conditions',
    classes: 1,
    validDays: 30,
    price: 2500,
    pricePerClass: 2500,
  },
  {
    id: 'online-monthly',
    name: 'Online-Only Monthly',
    description: 'Unlimited online classes streamed to your home',
    classes: 999,
    validDays: 30,
    price: 999,
    pricePerClass: 0,
  },
];
