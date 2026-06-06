export interface Education {
  year: string;
  title: string;
  institution: string;
}

export interface Review {
  name: string;
  text: string;
  duration: string;
}

export interface TeachingStyle {
  pillar: string;
}

export interface Instructor {
  slug: string;
  name: string;
  certification: string[];
  specializations: string[];
  yearsTeaching: number;
  training: string;
  languages: string[];
  signatureClass: string;
  philosophy: string;
  journey: string;
  education: Education[];
  teachingStyle: string[];
  reviews: Review[];
  classesSlugs: string[];
  imageInitials: string;
}

export const instructors: Instructor[] = [
  {
    slug: 'dr-ramesh-joshi',
    name: 'Dr. Ramesh Joshi',
    certification: ['E-RYT 500', 'C-IAYT (Certified Yoga Therapist)'],
    specializations: ['Hatha Yoga', 'Ashtanga Yoga', 'Therapeutic Yoga', 'Yoga Philosophy', 'Pranayama'],
    yearsTeaching: 20,
    training: 'Kaivalyadhama Institute, Lonavala; Post-graduate studies in Yoga Science',
    languages: ['Hindi', 'English', 'Sanskrit'],
    signatureClass: 'Pranayama Masterclass & Philosophy Sessions',
    philosophy: 'Yoga is not about bending forward or backward, but about bending your awareness inward to experience the infinite consciousness within.',
    journey: `Dr. Ramesh Joshi discovered yoga at 22 while recovering from a severe spinal injury that had left him bedridden for months. Conventional medicine offered limited solutions, so in desperation, he turned to the ancient practice that his grandmother had always spoken about. Within three weeks of dedicated practice, he was walking. Within three months, he was back to his full capacity. This profound personal transformation became the seed of his life's work.\n\nAfter his recovery, Ramesh pursued yoga academically and spiritually. He spent seven years studying at the prestigious Kaivalyadhama Institute in Lonavala, immersing himself in both the physical and philosophical dimensions of yoga. He earned his E-RYT 500 certification and completed a rigorous training in Yoga Therapy (C-IAYT), adding scientific understanding to his intuitive knowledge of how yoga heals.\n\nFor the past two decades, Dr. Ramesh has been teaching at Praana and training yoga teachers throughout India. His unique approach combines ancient yoga wisdom with modern anatomy and physiology. He has personally guided over 2,500 students through their yoga journeys and trained more than 150 yoga teachers. His passion for pranayama (breathing techniques) is infectious—students often report that a single pranayama session with him has shifted their entire experience of yoga.\n\nDr. Ramesh holds a profound belief that yoga is a complete science for living fully, and he dedicates himself to transmitting this knowledge authentically and completely. In his presence, students feel the depth of someone who has truly lived the teachings, not just studied them.`,
    education: [
      {
        year: '2000',
        title: 'E-RYT 500 Certification',
        institution: 'Kaivalyadhama Institute, Lonavala'
      },
      {
        year: '2005',
        title: 'C-IAYT (Certified Yoga Therapist)',
        institution: 'International Association of Yoga Therapists'
      },
      {
        year: '2008',
        title: 'Post-graduate Diploma in Yoga Science',
        institution: 'Kaivalyadhama Institute'
      }
    ],
    teachingStyle: [
      'Precision in alignment and proper technique',
      'Deep knowledge of anatomy and therapeutic applications',
      'Philosophical integration with physical practice'
    ],
    reviews: [
      {
        name: 'Meera Gupta',
        text: 'Dr. Ramesh\'s pranayama classes changed my entire breathing pattern. I had suffered from anxiety for 15 years, and within a month of his techniques, I was significantly calmer. His knowledge is extraordinary.',
        duration: '3 years'
      },
      {
        name: 'Arun Verma',
        text: 'As someone recovering from a back surgery, Dr. Ramesh designed a personalized therapeutic approach that had me pain-free within three months. His combination of ancient wisdom and modern understanding is remarkable.',
        duration: '2 years'
      },
      {
        name: 'Priya Malhotra',
        text: 'The philosophy sessions with Dr. Ramesh are life-changing. He doesn\'t just teach yoga; he teaches you how to live a more conscious, meaningful life. Truly a blessing.',
        duration: '4 years'
      }
    ],
    classesSlugs: ['ashtanga-yoga', 'hatha-yoga', 'therapeutic-yoga', 'kundalini-yoga', 'yoga-nidra'],
    imageInitials: 'RJ'
  },
  {
    slug: 'ananya-sharma',
    name: 'Ananya Sharma',
    certification: ['RYT 500', 'Aerial Yoga Certified', 'Prenatal Yoga Certified'],
    specializations: ['Vinyasa Flow', 'Aerial Yoga', 'Prenatal Yoga', 'Flow Sequencing'],
    yearsTeaching: 8,
    training: 'Rishikesh Yoga School; Goa Yoga Academy; International Aerial Yoga Certification',
    languages: ['Hindi', 'English', 'Marathi'],
    signatureClass: 'Vinyasa Flow',
    philosophy: 'Every breath is a new beginning. In the flow of movement and breath, we discover our infinite capacity for transformation.',
    journey: `Ananya grew up in a traditional yoga family but initially rebelled against it, pursuing a corporate career instead. After five years in the consulting world, burnout hit hard. She was exhausted, disconnected from her body, and living someone else's definition of success. At 28, she made a radical decision: she quit her job and moved to Rishikesh to study yoga seriously.\n\nWhat began as a personal healing journey became a calling. In Rishikesh, under the guidance of renowned teachers, Ananya discovered the power of Vinyasa Flow—the dynamic, breath-synchronized movement that had initially seemed too athletic compared to her grandmother's gentler Hatha practice. She fell in love with the way flowing movement became a meditation, how the heat generated by the practice purified both body and mind.\n\nAfter completing her RYT 500 training, Ananya spent time in Goa studying with aerial yoga pioneers. The combination of flow and freedom that aerial yoga provided fascinated her, and she became certified in this innovative practice. She also completed specialized training in Prenatal Yoga, recognizing the unique needs of pregnant students seeking to maintain their practice.\n\nAnanya joined Praana eight years ago and has become beloved for her creative sequencing and the joy she brings to classes. She has trained over 200 students in Vinyasa Flow and regularly mentors newer teachers. Her own journey from corporate burnout to yoga teacher is a living testament to the transformative power of the practice.`,
    education: [
      {
        year: '2016',
        title: 'RYT 500 Certification',
        institution: 'Rishikesh Yoga School'
      },
      {
        year: '2018',
        title: 'Aerial Yoga Certification',
        institution: 'International Aerial Yoga Academy'
      },
      {
        year: '2019',
        title: 'Prenatal Yoga Specialization',
        institution: 'Goa Yoga Academy'
      }
    ],
    teachingStyle: [
      'Creative and dynamic sequencing that keeps students engaged',
      'Emphasis on finding joy and freedom in movement',
      'Accessible modifications for all levels'
    ],
    reviews: [
      {
        name: 'Neha Deshmukh',
        text: 'Ananya\'s Vinyasa classes are pure energy. Her sequences are always fresh and challenging, and her enthusiasm is contagious. I\'ve been practicing with her for three years and never get bored.',
        duration: '3 years'
      },
      {
        name: 'Sophia D\'Souza',
        text: 'During my pregnancy, Ananya made me feel strong and capable instead of fragile. Her prenatal classes helped me stay confident about my body throughout all three trimesters.',
        duration: '2 years'
      },
      {
        name: 'Rajesh Kumar',
        text: 'The first time I tried Aerial with Ananya, I was terrified. Her patient, encouraging approach helped me overcome my fear and experience yoga from an entirely new perspective. Highly recommended!',
        duration: '1 year'
      }
    ],
    classesSlugs: ['vinyasa-flow', 'aerial-yoga', 'prenatal-yoga', 'hatha-yoga'],
    imageInitials: 'AS'
  },
  {
    slug: 'priya-nair',
    name: 'Priya Nair',
    certification: ['E-RYT 200', 'RCYT (Registered Children\'s Yoga Teacher)', 'Kundalini Yoga Certified'],
    specializations: ['Power Yoga', 'Kids Yoga', 'Kundalini Yoga', 'Energy Work'],
    yearsTeaching: 7,
    training: 'AYM Rishikesh; Kids Yoga International Certification; Kundalini Academy Training',
    languages: ['Hindi', 'English', 'Malayalam', 'Kannada'],
    signatureClass: 'Kids Yoga & Power Yoga',
    philosophy: 'The greatest gift we can give our children is to teach them that their bodies are wise, that their feelings matter, and that they have infinite potential within them.',
    journey: `Priya Nair discovered yoga while working as a school teacher, frustrated with children\'s increasing anxiety, behavioral issues, and disconnection from their own bodies. She noticed that after just one 20-minute yoga session, even the most hyperactive, troubled children would become calm and focused. This observation sparked her passion for bringing yoga to children.\n\nShe completed her yoga teacher training in Rishikesh but felt called to specialized work with children. She pursued additional certifications in Children\'s Yoga, learning developmental psychology, how to engage young minds, and how to make yoga fun without losing its transformative essence. The combination of her teaching experience and yoga training made her uniquely qualified to bridge these two worlds.\n\nOver the years, Priya has introduced yoga to over 1,500 children through schools, community centers, and her own classes. She has seen shy children blossom into confident performers, aggressive children learn emotional regulation, and anxious kids discover peace. Her Power Yoga classes for adults are equally dynamic—she brings the same energy, engagement, and joy to adult classes.\n\nRecently, Priya completed training in Kundalini Yoga, adding another dimension to her teaching. She now offers Kundalini classes that make this profound practice accessible and engaging, not mysterious or intimidating. At Praana, Priya is known as the teacher who makes yoga fun while maintaining its depth and authenticity.`,
    education: [
      {
        year: '2017',
        title: 'E-RYT 200 Certification',
        institution: 'AYM Rishikesh'
      },
      {
        year: '2018',
        title: 'RCYT (Registered Children\'s Yoga Teacher)',
        institution: 'Kids Yoga International'
      },
      {
        year: '2021',
        title: 'Kundalini Yoga Certification',
        institution: 'Kundalini Academy, Los Angeles'
      }
    ],
    teachingStyle: [
      'Energetic and engaging, making yoga fun and accessible',
      'Deep understanding of developmental stages and learning styles',
      'Integration of play, imagination, and authentic yogic tradition'
    ],
    reviews: [
      {
        name: 'Arjun Singh',
        text: 'My seven-year-old was hyperactive and anxious. After Priya\'s kids yoga classes, he\'s calmer at home and doing better in school. She\'s a miracle worker with children!',
        duration: '6 months'
      },
      {
        name: 'Deepak Patel',
        text: 'Priya\'s Power Yoga class is intense, fun, and addictive. She keeps you challenged while making you laugh. The best workout I\'ve found in years.',
        duration: '2 years'
      },
      {
        name: 'Maya Sharma',
        text: 'Priya\'s Kundalini classes opened a whole new dimension to my practice. She makes the spiritual aspects accessible without being intimidating. Absolutely transformative.',
        duration: '1 year'
      }
    ],
    classesSlugs: ['power-yoga', 'kids-yoga', 'kundalini-yoga', 'hatha-yoga'],
    imageInitials: 'PN'
  },
  {
    slug: 'vikram-mehta',
    name: 'Vikram Mehta',
    certification: ['RYT 200', 'Yin Yoga Certified', 'Sound Healing Certified'],
    specializations: ['Yin Yoga', 'Restorative Yoga', 'Yoga Nidra', 'Sound Healing', 'Meditation'],
    yearsTeaching: 5,
    training: 'Yoga training in Pune; Yin Yoga Academy (Goa); Sound Healing School; Advanced Meditation Retreats',
    languages: ['Hindi', 'English'],
    signatureClass: 'Yin Yoga with Sound Healing',
    philosophy: 'In the silence between breaths, in the stillness beneath our busyness, lies the truth of who we really are. Yoga teaches us how to find our way home.',
    journey: `Vikram Mehta was a successful but increasingly miserable investment banker when a severe panic attack during a meeting sent him to the emergency room. Convinced he was having a heart attack, after medical tests came back normal, he realized the problem wasn't his heart—it was his entire approach to living. He was running on adrenaline and stress, disconnected from his body and spirituality.\n\nFriends suggested yoga as a way to manage stress. Vikram took his first class with skepticism, but something shifted. The slow, deliberate breathing calmed his racing mind in ways nothing else had. The extended holds in Yin poses created space for emotions he'd been suppressing for years to surface and release. He was hooked.\n\nHe left banking and pursued yoga training, moving to Pune to study intensively. His analytical banking mind, which had caused him so much suffering in the financial world, became an asset in deeply understanding the mechanics of yoga and how different practices affect the nervous system. He specialized in Yin Yoga because it had saved him, and wanted to help others discover this same healing.\n\nLater, Vikram discovered Sound Healing and how specific frequencies and instruments could deepen the meditative states created by Yin Yoga. He completed extensive training in this modality and now offers unique classes that combine Yin, Sound, and meditation. He has led multiple meditation retreats and guided hundreds of people back to inner peace. At Praana, Vikram is the teacher students seek when they're exhausted, overwhelmed, or spiritually lost.`,
    education: [
      {
        year: '2018',
        title: 'RYT 200 Certification',
        institution: 'Yoga Institute Pune'
      },
      {
        year: '2019',
        title: 'Yin Yoga Certification',
        institution: 'Yin Yoga Academy, Goa'
      },
      {
        year: '2020',
        title: 'Sound Healing Certification',
        institution: 'Sound Healing International'
      }
    ],
    teachingStyle: [
      'Slow, meditative, and deeply restorative approach',
      'Integration of sound and vibrational healing with yoga',
      'Creating safe containers for emotional release and processing'
    ],
    reviews: [
      {
        name: 'Anjali Chadha',
        text: 'Vikram\'s Yin classes saved my marriage and my sanity. After a stressful period, his classes helped me process years of suppressed emotions. His presence is incredibly calming.',
        duration: '3 years'
      },
      {
        name: 'Sanjay Bhatt',
        text: 'I\'ve never felt so relaxed as I do in Vikram\'s Sound Healing Yin sessions. The combination of the singing bowls, his voice, and the gentle poses creates an almost transcendent experience.',
        duration: '2 years'
      },
      {
        name: 'Ravi Nambiar',
        text: 'As someone with severe insomnia and anxiety, Vikram\'s Yoga Nidra classes have been life-changing. He creates a sense of safety and deep relaxation that medications never achieved.',
        duration: '1.5 years'
      }
    ],
    classesSlugs: ['yin-yoga', 'restorative-yoga', 'yoga-nidra'],
    imageInitials: 'VM'
  },
  {
    slug: 'sunita-agarwal',
    name: 'Sunita Agarwal',
    certification: ['RYT 200', 'Prenatal Yoga Certified', 'Postpartum Yoga Certified', 'Women\'s Health Specialist'],
    specializations: ['Prenatal Yoga', 'Postpartum Yoga', 'Women\'s Health', 'Restorative Yoga', 'Menstrual Cycle Awareness'],
    yearsTeaching: 9,
    training: 'Bangalore Yoga Center; IYA Chennai; International Prenatal Yoga Association',
    languages: ['Hindi', 'English', 'Gujarati'],
    signatureClass: 'Prenatal Yoga & Women\'s Wellness Workshops',
    philosophy: 'Every woman\'s body is a miracle. Yoga teaches us to honor this miracle, to trust our bodies, and to prepare ourselves for the sacred journey of motherhood with confidence and grace.',
    journey: `Sunita Agarwal\'s passion for prenatal yoga was born from her own transformative pregnancy experience. When she became pregnant at 32, she was anxious about everything—would her body change? Would labor be painful? Could she handle motherhood? She turned to yoga and discovered something remarkable: the practice didn\'t just prepare her body for labor; it completely shifted her relationship with pregnancy itself.\n\nInstead of being something to endure, pregnancy became a sacred journey of self-discovery. Through her practice, she connected deeply with her growing baby, processed fears and emotions, and built confidence in her body\'s wisdom. When labor came, her breath and yoga training helped her move through contractions with acceptance rather than resistance. Her birth was empowering rather than traumatic.\n\nAfter having her second child, Sunita pursued formal training in prenatal and postpartum yoga. She realized that her personal experience was just the beginning—there was so much more to offer women. She completed certifications in Prenatal Yoga, Postpartum Yoga, and Women\'s Health, studying under renowned specialists. She also developed a deep understanding of how yoga can support women through the entire lifecycle—menstrual cycle awareness, fertility support, pregnancy, postpartum recovery, and menopause.\n\nFor the past nine years, Sunita has guided nearly 400 pregnant women through their journeys. She has trained over 30 prenatal yoga teachers. Her warm, nurturing presence and intimate understanding of women\'s needs make her the go-to teacher for expecting mothers. At Praana, she also leads popular Women\'s Wellness workshops that address menstrual health, fertility, and life transitions specific to women.`,
    education: [
      {
        year: '2015',
        title: 'RYT 200 Certification',
        institution: 'Bangalore Yoga Center'
      },
      {
        year: '2016',
        title: 'Prenatal Yoga Specialization',
        institution: 'IYA Chennai'
      },
      {
        year: '2018',
        title: 'Postpartum & Women\'s Health Certification',
        institution: 'International Prenatal Yoga Association'
      }
    ],
    teachingStyle: [
      'Warm, nurturing, and deeply attuned to women\'s unique needs',
      'Integration of anatomy, breath, and emotional support',
      'Emphasis on body confidence and trust in the birth process'
    ],
    reviews: [
      {
        name: 'Neha Kapoor',
        text: 'Sunita\'s prenatal classes made me feel strong, prepared, and confident throughout my pregnancy. Her guidance during labor was invaluable, and I believe her teaching helped me have a beautiful, empowering birth.',
        duration: '2 years'
      },
      {
        name: 'Divya Nair',
        text: 'As someone struggling with PCOD and fertility issues, Sunita\'s women\'s health workshops and therapeutic approach helped me feel more connected to my body. Her compassion is incredible.',
        duration: '1.5 years'
      },
      {
        name: 'Priyanka Verma',
        text: 'Postpartum was overwhelming until I took Sunita\'s postpartum recovery classes. She helped me heal physically, regain confidence, and navigate the emotional journey of new motherhood with grace.',
        duration: '1 year'
      }
    ],
    classesSlugs: ['prenatal-yoga', 'restorative-yoga', 'therapeutic-yoga', 'hatha-yoga'],
    imageInitials: 'SA'
  }
];
