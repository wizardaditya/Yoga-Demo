export type YogaLevel = "Beginner" | "All Levels" | "Intermediate" | "Intermediate-Advanced" | "Advanced";

export interface SessionItem {
  name: string;
  duration: number;
  description: string;
}

export interface YogaClass {
  slug: string;
  name: string;
  level: YogaLevel;
  duration: number;
  shortDescription: string;
  fullDescription: string;
  whatYouGain: string[];
  whoItsFor: string;
  batchTimes: string;
  price: number;
  sessionStructure: SessionItem[];
  benefits: string[];
  contraindications: string[];
  relatedSlugs: string[];
  origin: string;
  iconHint: string;
}

export const yogaClasses: YogaClass[] = [
  {
    slug: 'hatha-yoga',
    name: 'Hatha Yoga',
    level: 'All Levels',
    duration: 60,
    shortDescription: 'The foundation of all yoga styles',
    fullDescription: `Hatha yoga is the physical foundation upon which all modern yoga practices are built. The term "hatha" comes from "ha" (sun) and "tha" (moon), representing the balance of opposing energies within the body. This style focuses on holding poses for several breaths, allowing practitioners to develop strength, stability, and body awareness at their own pace.\n\nUnlike faster-paced practices like Vinyasa, Hatha yoga gives you time to understand proper alignment in each posture. This deliberate approach makes it ideal for beginners who need to build a strong foundation, but it remains beneficial for advanced practitioners seeking deeper awareness in fundamental poses. The class typically includes standing poses, seated stretches, gentle backbends, and relaxation, always ending with Savasana (corpse pose) for integration.\n\nAt Praana, our Hatha classes are offered multiple times daily to accommodate different schedules. Whether you're recovering from an injury, building consistency in your practice, or simply seeking a grounded and mindful movement experience, Hatha provides the perfect container for transformation. The slower pace also allows for meaningful adjustments and personal attention from the instructor, creating a supportive learning environment.\n\nRegular Hatha practice cultivates not just physical flexibility and strength, but also mental clarity and emotional resilience. Many students report feeling more grounded, centered, and connected to their bodies after just a few weeks of consistent practice.`,
    whatYouGain: [
      'Increased flexibility and joint mobility',
      'Improved posture and body awareness',
      'Greater muscular strength and endurance',
      'Enhanced mind-body connection',
      'Better breathing control and pranayama foundation',
      'Stress relief and mental clarity'
    ],
    whoItsFor: 'Complete beginners, those seeking slower-paced classes, injury recovery, senior practitioners, and anyone wanting to build a solid yoga foundation.',
    batchTimes: '7:00 AM, 8:00 AM, 8:00 PM',
    price: 499,
    sessionStructure: [
      {
        name: 'Centering & Pranayama',
        duration: 5,
        description: 'Seated breathing exercises to calm the mind and prepare the body for practice'
      },
      {
        name: 'Warm-up Movements',
        duration: 5,
        description: 'Gentle neck rolls, shoulder circles, and spinal twists to increase circulation'
      },
      {
        name: 'Standing Poses',
        duration: 25,
        description: 'Tadasana, Uttanasana, Trikonasana, Virabhadrasana I & II held for 5-8 breaths each'
      },
      {
        name: 'Seated Postures',
        duration: 15,
        description: 'Paschimottanasana, Baddha Konasana, Marjaryasana-Bitilasana for deep stretching'
      },
      {
        name: 'Relaxation & Savasana',
        duration: 10,
        description: 'Final rest pose with guided body scan meditation for complete integration'
      }
    ],
    benefits: [
      'Builds foundational strength and flexibility',
      'Improves spinal alignment and posture',
      'Reduces stress and anxiety through breathwork',
      'Enhances body awareness and proprioception',
      'Strengthens core muscles and stabilizers',
      'Promotes mental clarity and emotional balance'
    ],
    contraindications: [
      'Severe spinal injuries should be done under therapeutic guidance',
      'Recent surgery requires modifications and doctor clearance'
    ],
    relatedSlugs: ['restorative-yoga', 'vinyasa-flow', 'yin-yoga'],
    origin: 'Hatha yoga is the oldest form of yoga, with roots in ancient India dating back over 5,000 years. It systematizes physical postures and breathing to prepare the body for meditation.',
    iconHint: 'flow'
  },
  {
    slug: 'vinyasa-flow',
    name: 'Vinyasa Flow',
    level: 'Intermediate',
    duration: 60,
    shortDescription: 'Breath-synchronized movement for heat and vitality',
    fullDescription: `Vinyasa Flow is a dynamic and energetic yoga practice where movement is synchronized with breath. The term "vinyasa" means "to place in a special way," and this practice literally choreographs movement to match the rhythm of your breathing—inhale to move into a pose, exhale to transition deeper or move forward.\n\nUnlike the static holds of Hatha yoga, Vinyasa flows from one pose to the next in a continuous sequence, creating an internal heat that purifies the body and builds cardiovascular fitness. A typical Vinyasa class begins with sun salutations to warm the body, moves through standing sequences that build strength and stability, and concludes with cooling postures and relaxation.\n\nThe synchronized breath-movement connection in Vinyasa is what makes this practice transformative. It creates a moving meditation where your mind becomes completely absorbed in the present moment. The continuous flow also helps improve cardiovascular endurance, making Vinyasa popular among those seeking both the spiritual benefits of yoga and the physical conditioning of a workout.\n\nOur Vinyasa Flow classes at Praana are designed to be accessible to intermediate practitioners while remaining challenging enough for advanced students. Instructors offer modifications and variations so that each student can practice at their appropriate level. Whether you're looking to build heat in your body, increase your cardiovascular fitness, or deepen your mind-body connection, Vinyasa Flow offers a complete practice in one powerful session.`,
    whatYouGain: [
      'Cardiovascular fitness and endurance',
      'Full-body strength and toning',
      'Heat-generating internal cleansing',
      'Enhanced breath control and capacity',
      'Moving meditation experience',
      'Energy and vitality throughout the day'
    ],
    whoItsFor: 'Intermediate practitioners, those with fitness backgrounds, students seeking dynamic practice, anyone wanting to build heat and strength, athletes looking for yoga cross-training.',
    batchTimes: '6:00 PM',
    price: 499,
    sessionStructure: [
      {
        name: 'Centering',
        duration: 3,
        description: 'Brief meditation and intention-setting while seated or standing'
      },
      {
        name: 'Surya Namaskar (Sun Salutations)',
        duration: 10,
        description: 'Flowing sun salutations A and B to build internal heat and warm muscles'
      },
      {
        name: 'Standing Sequence',
        duration: 25,
        description: 'Standing poses linked with breath—warriors, triangles, and balancing postures'
      },
      {
        name: 'Flow Transitions',
        duration: 12,
        description: 'Dynamic transitions including chaturangas, upward and downward dogs'
      },
      {
        name: 'Cooling & Savasana',
        duration: 10,
        description: 'Seated stretches, gentle backbends, and extended relaxation pose'
      }
    ],
    benefits: [
      'Builds lean muscle and tones the entire body',
      'Increases cardiovascular strength and stamina',
      'Detoxifies through internal heat and sweating',
      'Improves breath capacity and respiratory health',
      'Creates a meditative state through movement',
      'Boosts metabolism and energy levels'
    ],
    contraindications: [
      'Pregnancy beyond first trimester should use modifications',
      'High blood pressure may need gentler variations of inversions'
    ],
    relatedSlugs: ['power-yoga', 'ashtanga-yoga', 'hatha-yoga'],
    origin: 'Vinyasa Flow is a modern evolution of Ashtanga yoga, developed in the 20th century to make yoga more dynamic and fitness-oriented while maintaining its spiritual roots.',
    iconHint: 'flame'
  },
  {
    slug: 'ashtanga-yoga',
    name: 'Ashtanga Yoga',
    level: 'Intermediate-Advanced',
    duration: 75,
    shortDescription: 'Mysore-style six-series structured practice',
    fullDescription: `Ashtanga yoga is a rigorous and structured form of yoga consisting of six fixed sequences of poses linked by breath and movement. The practice follows a specific order of asanas, progressing from the Primary Series (Yoga Chikitsa) through five additional sequences of increasing difficulty. Each series must be mastered before advancing to the next, creating a clear pathway of progression that can take years to complete.\n\nThe word "Ashtanga" refers to the eight limbs of yoga outlined in Patanjali's Yoga Sutras, but the practice is known for its dynamic, heat-building sequences. When practiced in the traditional Mysore style, students learn poses individually from the teacher while moving at their own pace—the teacher observes, adjusts, and introduces new poses as the student is ready. This personalized approach within a group setting is what makes Ashtanga so powerful.\n\nAt Praana, we offer Ashtanga in Mysore-style classes where experienced practitioners develop a personal practice under guidance, and traditional led classes where the entire sequence is counted together. The repetition of the same sequence day after day creates a meditative rhythm where the mind can settle and the body can progressively deepen. This consistency is key to the Ashtanga method—the same sequence reveals different things as your body, mind, and spirit evolve.\n\nAshtanga is not just physical exercise; it's a complete system of self-transformation. The heat generated, the discipline required, and the internal focus cultivate what yogis call "tapas"—a purifying fire that burns away mental patterns and physical blockages. Practitioners often report profound shifts in how they relate to challenges both on and off the mat.`,
    whatYouGain: [
      'Deep strength and flexibility over time',
      'Clear structure and progression in your practice',
      'Intense internal cleansing through heat',
      'Disciplined approach to personal practice',
      'Mind-body-spirit integration',
      'Access to a global Ashtanga yoga community'
    ],
    whoItsFor: 'Intermediate to advanced practitioners, those seeking structure and discipline, serious yoga students, people willing to commit to consistent practice, those fascinated by traditional yoga methods.',
    batchTimes: '5:30 AM',
    price: 599,
    sessionStructure: [
      {
        name: 'Opening Mantra & Pranayama',
        duration: 5,
        description: 'Traditional Sanskrit chanting and three-part breathing (Ujjayi pranayama)'
      },
      {
        name: 'Sun Salutations',
        duration: 10,
        description: 'Five Sun Salutation A and nine Sun Salutation B sequences'
      },
      {
        name: 'Standing Sequence',
        duration: 20,
        description: 'Fixed standing poses in precise order: Padangusthasana, Padahastasana, Trikonasana, Parivrtta Trikonasana, and more'
      },
      {
        name: 'Seated Sequence (Primary Series)',
        duration: 25,
        description: 'Dandasana, Paschimottanasana, Purvottanasana, Navasana, Mari A-D, Janu Sirsasana, and related poses'
      },
      {
        name: 'Closing Sequence',
        duration: 10,
        description: 'Shoulderstand, Plow pose, and final relaxation with closing mantra'
      }
    ],
    benefits: [
      'Builds exceptional strength and endurance',
      'Increases spinal and hip flexibility',
      'Generates internal heat for detoxification',
      'Creates mental focus and concentration',
      'Develops discipline and consistent practice',
      'Purifies nadis (energy channels) in the body'
    ],
    contraindications: [
      'Should not be attempted during pregnancy',
      'Serious shoulder or knee injuries need modifications before starting'
    ],
    relatedSlugs: ['vinyasa-flow', 'hatha-yoga', 'kundalini-yoga'],
    origin: 'Ashtanga yoga was systematized in the early 20th century by Sri Krishnamacharya and his student K. Pattabhi Jois in Mysore, India. It combines elements of ancient yoga texts with modern asana practice.',
    iconHint: 'fire'
  },
  {
    slug: 'yin-yoga',
    name: 'Yin Yoga',
    level: 'All Levels',
    duration: 60,
    shortDescription: 'Slow floor-based holds for deep release',
    fullDescription: `Yin yoga is a slow, meditative practice where poses are held for extended periods, typically 3-5 minutes or longer. Unlike the muscular engagement of other yoga styles, Yin focuses on relaxing the muscles and targeting the deeper connective tissues—tendons, ligaments, fascia, and bones. By remaining still and passive in poses, you create the space for the body to open naturally and for the mind to settle into profound stillness.\n\nThe philosophy of Yin yoga aligns with Traditional Chinese Medicine concepts, particularly the flow of prana (life force energy) through meridian lines in the body. Each pose is designed to stimulate specific meridians and organs, promoting health and balance. A typical Yin class is practiced on the floor, with most poses performed in a reclined or seated position, making it accessible regardless of age or fitness level.\n\nWhat makes Yin yoga unique is that it teaches you to surrender rather than strive. In a culture obsessed with productivity and achievement, Yin asks you to simply be. Students often report feeling emotionally lighter after Yin classes, as suppressed feelings stored in connective tissues are released. The extended holds also give you ample time to observe your thoughts and reactions without judgment—a moving meditation that quiets the mental chatter.\n\nAt Praana, our Yin yoga classes are perfect for those seeking balance after vigorous practices, anyone dealing with stress and tension, and those wanting to explore the meditative depths of yoga. Whether you practice Yin as a standalone style or combine it with more dynamic practices, it offers profound healing on every level.`,
    whatYouGain: [
      'Deep release of chronic tension',
      'Improved flexibility in joints and connective tissue',
      'Enhanced emotional processing and release',
      'Parasympathetic nervous system activation',
      'Mental stillness and meditation',
      'Better sleep and relaxation response'
    ],
    whoItsFor: 'Anyone seeking deep relaxation, students with tight hips and hamstrings, those recovering from intense exercise, people dealing with stress and anxiety, yogis seeking balance.',
    batchTimes: '7:00 PM',
    price: 499,
    sessionStructure: [
      {
        name: 'Centering & Body Scan',
        duration: 5,
        description: 'Seated meditation with awareness of the body and its sensations'
      },
      {
        name: 'Warm-up Poses',
        duration: 5,
        description: 'Gentle cat-cow and spinal twists to prepare the connective tissue'
      },
      {
        name: 'Floor-based Yin Poses',
        duration: 40,
        description: 'Dragon, Butterfly, Caterpillar, Reclined Twist, Happy Baby, and Saddle poses—each held 3-5 minutes'
      },
      {
        name: 'Integration & Savasana',
        duration: 10,
        description: 'Extended relaxation with optional yoga nidra guidance for complete restoration'
      }
    ],
    benefits: [
      'Increases range of motion in joints',
      'Reduces chronic pain and tension patterns',
      'Activates parasympathetic nervous system',
      'Balances emotions and releases stored energy',
      'Improves sleep quality',
      'Quiets mental activity and promotes meditation'
    ],
    contraindications: [
      'Acute inflammation or recent injuries should be avoided',
      'Hypermobility (extreme joint laxity) requires careful modifications'
    ],
    relatedSlugs: ['restorative-yoga', 'yoga-nidra', 'hatha-yoga'],
    origin: 'Yin yoga was developed in the 1970s-1980s by Chinese martial arts master Paul Grilley and American yoga teacher Sarah Powers, combining yoga with Taoist philosophy and Traditional Chinese Medicine concepts.',
    iconHint: 'moon'
  },
  {
    slug: 'kundalini-yoga',
    name: 'Kundalini Yoga',
    level: 'All Levels',
    duration: 75,
    shortDescription: 'Breathwork, mantra, mudra, and kriyas for spiritual awakening',
    fullDescription: `Kundalini yoga is an ancient spiritual practice aimed at awakening the dormant spiritual energy (kundalini) believed to reside at the base of the spine. This transformative practice combines dynamic postures, breathing techniques (pranayama), hand gestures (mudras), chanting (mantra), and rapid movements (kriyas) to stimulate and channel this profound energy upward through the energy centers (chakras) of the body.\n\nThe practice is deeply rooted in Hindu and Tantric philosophy but has been modernized by teachers like Yogi Bhajan, making it accessible to contemporary practitioners. A Kundalini class feels different from other yoga styles—you'll hear chanting, experience vigorous rhythmic movements, and engage in powerful breathing practices. The intensity isn't physical but energetic and spiritual, making it accessible to people of all fitness levels while being profoundly transformative.\n\nOne of the hallmarks of Kundalini yoga is the use of mantras like "Sat Nam" (truth is my identity) and "Ong Namo Guru Dev Namo" (I bow to the teacher within). These sacred sounds have specific vibrational frequencies that are believed to directly affect consciousness. Combined with mudras—meaningful hand positions—and breathwork, the practice becomes a form of active meditation that can rapidly shift your mental and emotional state.\n\nAt Praana, our Kundalini classes are designed to be safe and grounding while still accessing the profound spiritual potential of this practice. Whether you're seeking spiritual awakening, emotional healing, or simply a different dimension of yoga, Kundalini offers a direct path to transformation.`,
    whatYouGain: [
      'Spiritual awakening and higher consciousness',
      'Emotional healing and release',
      'Increased vitality and life force energy',
      'Enhanced intuition and inner wisdom',
      'Greater self-awareness and transformation',
      'Connection to sacred tradition and mantra'
    ],
    whoItsFor: 'Spiritually inclined practitioners, those seeking transformation, anyone interested in chakras and energy work, individuals open to mantra and chanting, seekers of higher consciousness.',
    batchTimes: '7:00 PM',
    price: 599,
    sessionStructure: [
      {
        name: 'Opening Mantra & Tuning In',
        duration: 5,
        description: 'Group chanting of "Ong Namo Guru Dev Namo" to attune to inner teacher'
      },
      {
        name: 'Pranayama & Breathwork',
        duration: 10,
        description: 'Kapalabhati (skull-shining breath), Alternate Nostril, and other clearing breaths'
      },
      {
        name: 'Kriya (Set) Sequence',
        duration: 35,
        description: 'Dynamic movements, mudras, and postures combined with specific breathing patterns'
      },
      {
        name: 'Meditation & Mantra',
        duration: 15,
        description: 'Seated chanting meditation focusing on chakra activation and spiritual connection'
      },
      {
        name: 'Relaxation & Closure',
        duration: 10,
        description: 'Integration and closing mantra, often with "Long Time Sun" blessing'
      }
    ],
    benefits: [
      'Activates kundalini energy for spiritual growth',
      'Purifies the nervous system and glandular system',
      'Expands consciousness and inner perception',
      'Releases emotional and psychological blocks',
      'Increases resilience and adaptability',
      'Enhances intuition and creative expression'
    ],
    contraindications: [
      'Severe anxiety or unprocessed trauma may need gentle modifications',
      'Mental health conditions should be discussed with the teacher'
    ],
    relatedSlugs: ['ashtanga-yoga', 'yoga-nidra', 'hatha-yoga'],
    origin: 'Kundalini yoga has roots in Hindu and Tantric philosophy dating back thousands of years. It was systematized and brought to the West by Yogi Bhajan in the 1960s.',
    iconHint: 'energy'
  },
  {
    slug: 'power-yoga',
    name: 'Power Yoga',
    level: 'Intermediate',
    duration: 60,
    shortDescription: 'Fast-paced fitness-focused practice for strength and cardio',
    fullDescription: `Power yoga is the intersection of yoga and fitness—a vigorous, fast-paced practice designed to build strength, increase cardiovascular fitness, and boost metabolism. Derived from Ashtanga yoga but more freely structured, Power yoga sequences are creative and varied, combining flowing vinyasas with longer holds in challenging poses. The intensity and speed distinguish it from traditional yoga, making it especially appealing to athletes, gym-goers, and fitness enthusiasts.\n\nIn Power yoga, you'll find rapid transitions between poses, longer holds in strength-building asanas like Chaturanga and Navasana variations, and creative sequencing that keeps the body engaged and the mind focused. The practice generates heat, builds lean muscle, and develops cardiovascular endurance—all while maintaining the philosophical foundations of yoga. It's yoga without the spiritual window dressing, but with all the physical benefits intact.\n\nUnlike gentler forms of yoga, Power yoga classes are typically high-energy from start to finish. You'll sweat, your heart rate will elevate, and you'll finish feeling like you've had a complete workout. This style is perfect for those seeking a bridge between traditional yoga and gym-based fitness, or for experienced yogis wanting to maintain athletic conditioning alongside their spiritual practice.\n\nAt Praana, our Power yoga classes attract a diverse crowd—from corporate professionals seeking stress relief through intense movement, to athletes cross-training, to dedicated yogis wanting to maintain peak physical conditioning. Each class offers challenging variations and scalable modifications so everyone can find their edge.`,
    whatYouGain: [
      'Full-body strength and muscular tone',
      'Enhanced cardiovascular fitness and endurance',
      'Increased metabolism and calorie burn',
      'Mental focus and stress release through intense effort',
      'Improved athletic performance and functional fitness',
      'Confidence and empowerment'
    ],
    whoItsFor: 'Athletes and fitness enthusiasts, those seeking workout-level intensity, intermediate to advanced practitioners, people wanting to tone and strengthen, anyone using yoga for cross-training.',
    batchTimes: '6:00 AM',
    price: 499,
    sessionStructure: [
      {
        name: 'Warm-up & Centering',
        duration: 5,
        description: 'Brief centering followed by dynamic stretching and joint mobility'
      },
      {
        name: 'Sun Salutation Series',
        duration: 10,
        description: 'Multiple rounds of flowing sun salutations to build heat and warm muscles'
      },
      {
        name: 'Standing Strength Sequence',
        duration: 20,
        description: 'Warrior sequences, lunges, and balance poses held for longer durations'
      },
      {
        name: 'Core & Upper Body Work',
        duration: 15,
        description: 'Planks, chaturangas, boat poses, and arm-balance variations'
      },
      {
        name: 'Cool Down & Stretch',
        duration: 10,
        description: 'Gentle cooling stretches and brief savasana'
      }
    ],
    benefits: [
      'Builds lean muscle throughout the entire body',
      'Increases metabolic rate and fat-burning capacity',
      'Improves cardiovascular health and stamina',
      'Develops functional fitness for daily activities',
      'Enhances mental toughness and resilience',
      'Provides excellent stress relief through physical exertion'
    ],
    contraindications: [
      'Recent injuries should be carefully assessed before joining',
      'High blood pressure may need modification in certain poses'
    ],
    relatedSlugs: ['vinyasa-flow', 'hatha-yoga', 'ashtanga-yoga'],
    origin: 'Power yoga was developed in the late 1980s as a modern, fitness-oriented adaptation of Ashtanga yoga, popularized in the United States by Baron Baptiste and other influential teachers.',
    iconHint: 'lightning'
  },
  {
    slug: 'prenatal-yoga',
    name: 'Prenatal Yoga',
    level: 'Beginner',
    duration: 60,
    shortDescription: 'Safe and gentle practice for all trimesters',
    fullDescription: `Prenatal yoga is specifically designed to support the physical, emotional, and spiritual journey of pregnancy. This gentle practice honors the incredible changes happening in a woman's body while preparing her for the demands of labor and motherhood. Unlike standard yoga classes, prenatal yoga uses modifications that keep the growing baby safe, addresses the unique physical challenges of pregnancy, and creates a supportive community of expecting mothers.\n\nPhysically, prenatal yoga focuses on strengthening the legs and pelvic floor (crucial for labor), maintaining flexibility in the hips and lower back (which bear extra weight), and promoting good posture as the belly grows. It includes breathing practices that prepare the nervous system for labor and meditation that reduces anxiety and promotes bonding with the baby. Props like bolsters, blankets, and blocks are used generously to ensure comfort and proper alignment.\n\nWhat sets prenatal yoga apart is its acknowledgment that pregnancy is not just a physical state but an emotional and spiritual transition. Each trimester brings different physical needs and emotional experiences, and a skilled prenatal teacher guides you through all of it. The practice creates a sacred space where you can slow down, tune into your changing body, and connect with the new life growing within.\n\nAt Praana, our prenatal classes are led by certified instructors who understand the physiology and psychology of pregnancy. Classes are offered multiple times per week and can be attended from early pregnancy through the third trimester. Many students continue their yoga practice postpartum with our postpartum yoga classes for recovery and healing.`,
    whatYouGain: [
      'Stronger pelvic floor for easier labor and faster recovery',
      'Flexible hips and lower back for comfortable pregnancy',
      'Breathing techniques for pain management during labor',
      'Reduced anxiety and improved emotional well-being',
      'Connection with other expecting mothers',
      'Preparation for motherhood and postpartum recovery'
    ],
    whoItsFor: 'Pregnant women of all experience levels, expecting mothers seeking preparation for labor, women wanting community and support, those interested in natural birth techniques.',
    batchTimes: '9:00 AM',
    price: 599,
    sessionStructure: [
      {
        name: 'Centering & Breath Awareness',
        duration: 5,
        description: 'Seated meditation and bonding with baby through breath and touch'
      },
      {
        name: 'Gentle Warm-up',
        duration: 5,
        description: 'Neck and shoulder rolls, supported spine twists, and wrist circles'
      },
      {
        name: 'Standing Poses with Props',
        duration: 20,
        description: 'Supported warrior poses, modified triangle, and hip-opening poses using the wall or chair'
      },
      {
        name: 'Seated & Floor Work',
        duration: 15,
        description: 'Butterfly pose with forward fold, cat-cow for back relief, pelvic floor awareness'
      },
      {
        name: 'Relaxation & Visualization',
        duration: 15,
        description: 'Supported side-lying savasana with guided visualization for labor and motherhood'
      }
    ],
    benefits: [
      'Strengthens muscles needed for childbirth',
      'Increases flexibility and reduces pregnancy discomfort',
      'Teaches breathing techniques for labor pain management',
      'Reduces pregnancy-related anxiety and depression',
      'Improves sleep quality during pregnancy',
      'Shortens labor duration in some studies'
    ],
    contraindications: [
      'Placenta previa requires significant modifications',
      'High-risk pregnancies should be done under medical supervision'
    ],
    relatedSlugs: ['restorative-yoga', 'yoga-nidra', 'therapeutic-yoga'],
    origin: 'Prenatal yoga as a formal practice is a modern development, gaining prominence in the late 20th century as women sought natural approaches to pregnancy and birth. It combines traditional yoga with modern obstetric knowledge.',
    iconHint: 'heart'
  },
  {
    slug: 'restorative-yoga',
    name: 'Restorative Yoga',
    level: 'All Levels',
    duration: 75,
    shortDescription: 'Supported postures and deep relaxation',
    fullDescription: `Restorative yoga is the practice of complete healing and recovery. Using props like bolsters, blocks, blankets, and sandbags, each pose is fully supported so your muscles can completely relax while deeper healing occurs. A typical restorative class includes only 4-6 poses, each held for 10-15 minutes or longer. This isn't laziness—it's profound rest designed to activate the parasympathetic nervous system and trigger the body's natural healing response.\n\nIn our stressed and overstimulated modern world, restorative yoga offers what many of us are desperately missing: permission to slow down. When your body is fully supported in restorative poses, you can release held tension at the muscular, emotional, and nervous system levels. Students often fall asleep during restorative classes and wake feeling like they've had a full night's sleep—because the nervous system response is nearly identical.\n\nRestorative yoga is grounded in the understanding that healing happens in relaxation, not effort. While active practices build strength and flexibility, restorative yoga allows your body to integrate the benefits of all your other practices. It's particularly valuable for those recovering from injury or illness, managing chronic stress, dealing with emotional trauma, or simply seeking deep restoration in our demanding lives.\n\nAt Praana, our restorative classes provide the therapeutic environment where your body's intelligence can work at its own pace. Props are abundant, lighting is dim, and silence is honored. Many students find that after a few restorative sessions, their stress levels drop dramatically and they sleep better than they have in years.`,
    whatYouGain: [
      'Complete nervous system reset and stress relief',
      'Deep physical relaxation and tissue recovery',
      'Emotional release and psychological healing',
      'Enhanced sleep quality and restoration',
      'Accelerated recovery from injury or illness',
      'Renewed energy and vitality'
    ],
    whoItsFor: 'Anyone dealing with stress, insomnia, or anxiety, those recovering from injury or surgery, chronic pain sufferers, burnout cases, and anyone needing deep rest.',
    batchTimes: '7:00 PM',
    price: 599,
    sessionStructure: [
      {
        name: 'Centering & Body Awareness',
        duration: 5,
        description: 'Seated meditation with full prop setup around you for comfort'
      },
      {
        name: 'Supported Reclined Poses',
        duration: 30,
        description: 'Supported bridge, bolstered reclined butterfly, and legs-on-bolster poses'
      },
      {
        name: 'Supported Seated Pose',
        duration: 15,
        description: 'Bolstered forward fold or supported twist using props for complete comfort'
      },
      {
        name: 'Extended Savasana',
        duration: 25,
        description: 'Fully supported relaxation pose with optional guidance or complete silence'
      }
    ],
    benefits: [
      'Activates parasympathetic nervous system (rest and digest)',
      'Promotes deep physical relaxation and recovery',
      'Reduces cortisol and stress hormone levels',
      'Supports emotional processing and healing',
      'Improves insomnia and sleep quality',
      'Strengthens immune function'
    ],
    contraindications: [
      'Severe claustrophobia with props should use minimal covering',
      'Some back conditions need specific prop arrangements'
    ],
    relatedSlugs: ['yin-yoga', 'yoga-nidra', 'hatha-yoga'],
    origin: 'Restorative yoga was developed in the 1970s by Judith Hanson Lasater, drawing on Iyengar yoga principles and modern understanding of the nervous system to create a healing practice.',
    iconHint: 'relax'
  },
  {
    slug: 'yoga-nidra',
    name: 'Yoga Nidra',
    level: 'All Levels',
    duration: 45,
    shortDescription: 'Guided meditation and yogic sleep',
    fullDescription: `Yoga Nidra, literally "yogic sleep," is a guided meditation technique that takes you into a state of consciousness between waking and sleeping. While your body sleeps deeply, your mind remains aware, creating a unique brain state where profound healing and transformation can occur. Unlike regular sleep, where consciousness is lost, Yoga Nidra maintains a thread of awareness, allowing for conscious access to deeper levels of the mind.\n\nPracticed lying flat in Savasana with eyes closed, you follow a teacher's carefully structured guidance through systematic body awareness, breath observation, and visualization. The practice includes setting a sankalpa—a positive intention or resolve—at the beginning and end. Research shows that one hour of Yoga Nidra can provide as much rest as several hours of sleep, making it invaluable for insomniacs and those with high stress.\n\nOn a neurological level, Yoga Nidra takes you through different brain wave states. You move from beta (normal waking consciousness) into alpha (relaxed awareness), then theta (deep meditation and sleep), accessing the subconscious mind where deep healing and transformation are possible. Practitioners report that long-standing patterns of thought, trauma, and even physical ailments can shift through regular Yoga Nidra practice.\n\nAt Praana, our Yoga Nidra classes are offered as shorter sessions perfect for a lunch break reset, and also on Tuesday and Thursday evenings for deeper work. Whether you struggle with sleep, carry stress in your body, or seek personal transformation, Yoga Nidra offers a direct pathway to your deepest healing potential.`,
    whatYouGain: [
      'Deep physical and mental relaxation equal to several hours of sleep',
      'Access to subconscious mind for healing and transformation',
      'Resolution of trauma and deep emotional patterns',
      'Improved sleep quality and reduced insomnia',
      'Enhanced creativity and intuition',
      'Clarification of personal goals through sankalpa'
    ],
    whoItsFor: 'Insomniacs and those with sleep disorders, highly stressed individuals, those seeking deep relaxation, trauma survivors, creative people seeking inspiration, anyone with 45 minutes.',
    batchTimes: '7:30 PM',
    price: 399,
    sessionStructure: [
      {
        name: 'Settling & Intention Setting',
        duration: 5,
        description: 'Comfortable position setup and setting your personal intention (sankalpa)'
      },
      {
        name: 'Body Rotation of Consciousness',
        duration: 15,
        description: 'Guided awareness moving through each body part systematically'
      },
      {
        name: 'Breath & Opposites',
        duration: 12,
        description: 'Awareness of breathing and experience of opposite sensations (warm-cool, heavy-light)'
      },
      {
        name: 'Visualization & Integration',
        duration: 10,
        description: 'Guided imagery and integration of the experience'
      },
      {
        name: 'Closing & Sankalpa Repetition',
        duration: 3,
        description: 'Gentle return to waking awareness and repetition of intention'
      }
    ],
    benefits: [
      'Provides deep rest comparable to several hours of sleep',
      'Heals trauma stored in the nervous system',
      'Improves sleep quality and resolves insomnia',
      'Reduces anxiety and PTSD symptoms',
      'Enhances memory and learning capacity',
      'Activates the parasympathetic nervous system'
    ],
    contraindications: [
      'Severe untreated mental health conditions may need professional guidance',
      'Some people with seizure disorders should consult their doctor'
    ],
    relatedSlugs: ['restorative-yoga', 'yin-yoga', 'kundalini-yoga'],
    origin: 'Yoga Nidra is an ancient practice mentioned in Hindu sacred texts, systematized in modern times by Swami Satyananda Saraswati in the 1960s as a scientifically-designed relaxation technique.',
    iconHint: 'sleep'
  },
  {
    slug: 'aerial-yoga',
    name: 'Aerial Yoga',
    level: 'Intermediate',
    duration: 60,
    shortDescription: 'Suspended silk hammocks for decompression and freedom',
    fullDescription: `Aerial yoga combines traditional yoga poses with the support of soft fabric hammocks suspended from the ceiling. This unique practice allows you to experience poses from entirely new angles—upside down, floating, and decompressed from gravity. The silk supports create a playground of sensation where you can explore poses safely that might otherwise feel inaccessible, and inversions become effortless and deeply therapeutic.\n\nThe benefits of aerial yoga are multifaceted. The hammock support allows you to relax deeper into hip openers and backbends that normally feel restricted. Inversions become less intimidating because you're secured by fabric, allowing your body to completely surrender into spinal decompression. Weight is distributed across the hammock's surface, reducing pressure on joints while intensifying the stretch. The psychological benefits are equally profound—there's something about being suspended that awakens a sense of freedom and playfulness that transforms your relationship with your body.\n\nUnlike ground-based yoga, aerial yoga works your core intensely as you engage to control your body in three-dimensional space. You'll develop strength, coordination, and proprioception unlike anything you experience in traditional yoga. At the same time, the floating sensation creates a meditative, almost euphoric state that keeps practitioners coming back again and again.\n\nAt Praana, our aerial yoga classes are offered on weekends and are appropriate for intermediate practitioners with a basic understanding of yoga fundamentals. Our certified aerial yoga instructors ensure proper setup and progressive sequencing that safely builds your ability to work with the hammock.`,
    whatYouGain: [
      'Spinal decompression and relief from compression-related pain',
      'Exceptional core strength and stability',
      'Deeper hip opening and flexibility',
      'Full inversions made accessible and safe',
      'Enhanced proprioception and body awareness',
      'Playfulness and joy in practice'
    ],
    whoItsFor: 'Intermediate practitioners, those with spine issues seeking decompression, people wanting to explore inversions safely, anyone seeking novelty in their practice, those wanting core strength.',
    batchTimes: 'Weekends (Saturday & Sunday)',
    price: 699,
    sessionStructure: [
      {
        name: 'Ground-based Warm-up',
        duration: 5,
        description: 'Grounding stretches and breathing before entering the hammock'
      },
      {
        name: 'Hammock Familiarization',
        duration: 10,
        description: 'Learning to enter, exit, and balance in the hammock safely'
      },
      {
        name: 'Seated & Supported Poses',
        duration: 15,
        description: 'Hip openers, forward folds, and twists with hammock support'
      },
      {
        name: 'Inversions & Floating',
        duration: 20,
        description: 'Gentle inversions, backbends, and floating poses for spinal decompression'
      },
      {
        name: 'Core Work & Balance',
        duration: 7,
        description: 'Suspended core engagement and balance challenges'
      },
      {
        name: 'Final Relaxation',
        duration: 3,
        description: 'Savasana in the suspended hammock for deep restoration'
      }
    ],
    benefits: [
      'Decompresses the spine and alleviates compression-related pain',
      'Builds exceptional core strength and stability',
      'Makes inversions accessible and safe for all levels',
      'Increases flexibility through gentle traction',
      'Enhances proprioception and spatial awareness',
      'Releases tension and promotes deep relaxation'
    ],
    contraindications: [
      'Severe shoulder injuries may need modifications',
      'Recent abdominal surgery requires doctor clearance'
    ],
    relatedSlugs: ['power-yoga', 'vinyasa-flow', 'restorative-yoga'],
    origin: 'Aerial yoga was developed in the early 2000s by combining traditional yoga with aerial arts and dance. It gained popularity as a fitness trend but has deep therapeutic benefits grounded in yoga philosophy.',
    iconHint: 'sky'
  },
  {
    slug: 'kids-yoga',
    name: 'Kids Yoga',
    level: 'Beginner',
    duration: 45,
    shortDescription: 'Storytelling-based yoga for ages 5-14',
    fullDescription: `Kids yoga isn't just yoga simplified for children—it's a completely different approach to movement, mindfulness, and imagination. Through storytelling, games, music, and creative exploration, children learn yoga postures while developing flexibility, strength, body awareness, and emotional regulation. A typical kids yoga class feels more like imaginative play than structured exercise, which is exactly why it works so effectively.\n\nDuring a kids yoga class, you might become a growling lion in Lion's Pose, flow through a sequence imagining you're a butterfly transforming from caterpillar to butterfly, or balance on one leg as a strong tree. This imaginative framing captures children's natural inclination to play while embedding the benefits of yoga into their developing bodies and minds. Breathing exercises become adventures ("smelling the flowers, blowing out the candles"), and meditation becomes a calm journey to an imaginary safe place.\n\nThe benefits for children are substantial. Regular yoga practice develops focus and concentration, improves emotional regulation, builds confidence, and creates healthy movement habits. Children who practice yoga show improvements in behavior, academic performance, and emotional well-being. In our high-stress world where anxiety and attention issues are rising in children, yoga offers a natural, joyful solution.\n\nAt Praana, our kids yoga classes on Saturday and Sunday mornings are designed to be engaging, fun, and transformative. Led by certified teachers experienced with children, each class balances structure with playfulness, ensuring every child feels successful and excited to return.`,
    whatYouGain: [
      'Improved flexibility and strength for growing bodies',
      'Better focus and concentration for school',
      'Emotional regulation and stress management',
      'Increased body confidence and self-awareness',
      'Social skills and community connection',
      'Lifelong healthy movement habits'
    ],
    whoItsFor: 'Children ages 5-14, kids seeking stress relief, children with attention or behavioral challenges, any kid wanting to play and move creatively.',
    batchTimes: '10:00 AM',
    price: 399,
    sessionStructure: [
      {
        name: 'Opening Circle & Breathing',
        duration: 5,
        description: 'Fun breathing exercises and theme introduction for the class adventure'
      },
      {
        name: 'Warm-up Games',
        duration: 5,
        description: 'Movement games and stretches with imaginative themes'
      },
      {
        name: 'Storytelling Sequence',
        duration: 20,
        description: 'Yoga poses woven into an imaginative story (jungle adventure, ocean journey, etc.)'
      },
      {
        name: 'Mindfulness & Relaxation',
        duration: 10,
        description: 'Guided visualization and gentle relaxation with children\'s music'
      },
      {
        name: 'Closing Circle',
        duration: 5,
        description: 'Group "Namaste" and celebration of their yoga practice'
      }
    ],
    benefits: [
      'Improves flexibility, strength, and balance',
      'Develops focus and concentration',
      'Builds emotional intelligence and regulation',
      'Increases self-confidence and body awareness',
      'Reduces anxiety and stress',
      'Creates healthy, joyful movement habits'
    ],
    contraindications: [
      'Severe behavioral issues may benefit from one-on-one sessions first',
      'Physical limitations should be discussed with the teacher'
    ],
    relatedSlugs: ['hatha-yoga', 'prenatal-yoga', 'restorative-yoga'],
    origin: 'Kids yoga as a structured practice emerged in the 1980s, drawing on traditional yoga adapted for children\'s developmental stages and learning styles. It has become increasingly popular in schools and studios worldwide.',
    iconHint: 'smile'
  },
  {
    slug: 'therapeutic-yoga',
    name: 'Therapeutic Yoga',
    level: 'All Levels',
    duration: 75,
    shortDescription: 'Targeted practice for specific health conditions',
    fullDescription: `Therapeutic yoga is yoga designed not for general fitness, but for specific healing outcomes. Whether you're recovering from injury, managing a chronic condition, dealing with pain, or supporting medical treatment, therapeutic yoga offers scientifically-based postures, breathing techniques, and practices customized to address your particular health challenge. These aren't generic classes—therapeutic yoga is personalized medicine through movement.\n\nTherapeutic yoga is grounded in anatomy, physiology, and research evidence. A teacher trained in therapeutic yoga understands exactly how specific poses affect different body systems, which poses exacerbate certain conditions, and which accelerate healing. For example, someone with lower back pain receives a completely different practice than someone with shoulder impingement, and both differ from someone managing anxiety or insomnia.\n\nCommon therapeutic yoga applications include back pain recovery, arthritis management, carpal tunnel syndrome, anxiety and depression, high blood pressure, diabetes management, cancer recovery, and post-surgical rehabilitation. Many physical therapists now refer patients to therapeutic yoga as a complementary treatment, and insurance companies increasingly recognize its value in reducing healthcare costs and improving outcomes.\n\nAt Praana, our therapeutic yoga classes are led by certified therapeutic yoga instructors with additional training in anatomy and specific health conditions. We also offer personalized therapeutic consultations where your specific condition is assessed and a custom practice plan is created. Whether as a supplement to medical treatment or as a standalone healing modality, therapeutic yoga offers proven benefits for reclaiming health and vitality.`,
    whatYouGain: [
      'Targeted healing for specific health conditions',
      'Pain relief and improved function',
      'Reduced reliance on medications',
      'Faster recovery from injury or surgery',
      'Improved quality of life and daily functioning',
      'Evidence-based approach to health'
    ],
    whoItsFor: 'Those with chronic pain or injury, post-surgical patients, people with health conditions (arthritis, hypertension, diabetes), mental health support seekers, anyone wanting condition-specific healing.',
    batchTimes: 'Monday, Wednesday (Custom scheduling available)',
    price: 799,
    sessionStructure: [
      {
        name: 'Assessment & Intention',
        duration: 5,
        description: 'Brief check-in about current symptoms and setting session intention'
      },
      {
        name: 'Gentle Warm-up',
        duration: 10,
        description: 'Carefully selected movements to prepare the specific area being addressed'
      },
      {
        name: 'Therapeutic Postures',
        duration: 35,
        description: 'Customized poses targeting the specific condition with props and modifications'
      },
      {
        name: 'Pranayama & Meditation',
        duration: 15,
        description: 'Breathing and meditation techniques specific to the condition being treated'
      },
      {
        name: 'Savasana & Integration',
        duration: 10,
        description: 'Deep relaxation and integration with specific guidance for home practice'
      }
    ],
    benefits: [
      'Addresses root causes of pain and dysfunction',
      'Improves mobility and functional capacity',
      'Reduces inflammation and promotes healing',
      'Decreases pain medication dependence',
      'Supports medical treatment outcomes',
      'Restores confidence in the body'
    ],
    contraindications: [
      'Acute conditions require medical clearance first',
      'Severe conditions may need one-on-one sessions rather than group classes'
    ],
    relatedSlugs: ['restorative-yoga', 'prenatal-yoga', 'yin-yoga'],
    origin: 'Therapeutic yoga has roots in traditional yoga but was formalized as a distinct practice in the late 20th century by teachers like B.K.S. Iyengar and Mark Singleton, who applied yoga to specific medical conditions.',
    iconHint: 'heal'
  }
];
