export interface QuizOption {
  text: string;
  value: string;
}

export interface QuizQuestion {
  id: number;
  question: string;
  options: QuizOption[];
}

export interface QuizResult {
  recommendedSlug: string;
  message: string;
}

export const quizQuestions: QuizQuestion[] = [
  {
    id: 1,
    question: 'What brings you to yoga?',
    options: [
      { text: 'Stress relief and mental peace', value: 'stress-relief' },
      { text: 'Physical fitness and strength', value: 'fitness' },
      { text: 'Flexibility and mobility', value: 'flexibility' },
      { text: 'Spiritual growth and awakening', value: 'spiritual' },
      { text: 'Healing from an injury or condition', value: 'healing' }
    ]
  },
  {
    id: 2,
    question: 'How active are you currently?',
    options: [
      { text: 'Very active (exercise 5+ times/week)', value: 'very-active' },
      { text: 'Moderately active (3-4 times/week)', value: 'moderate' },
      { text: 'Somewhat active (1-2 times/week)', value: 'somewhat' },
      { text: 'Sedentary (little to no exercise)', value: 'sedentary' },
      { text: 'Recovering from illness or injury', value: 'recovering' }
    ]
  },
  {
    id: 3,
    question: 'What time of day suits you best?',
    options: [
      { text: 'Early morning (5-7 AM)', value: 'early-morning' },
      { text: 'Mid-morning (8-10 AM)', value: 'mid-morning' },
      { text: 'Afternoon (12-3 PM)', value: 'afternoon' },
      { text: 'Evening (6-9 PM)', value: 'evening' },
      { text: 'No preference, flexible', value: 'flexible' }
    ]
  },
  {
    id: 4,
    question: 'Do you have any health conditions or concerns?',
    options: [
      { text: 'No known conditions', value: 'none' },
      { text: 'Back pain or spinal issues', value: 'back-pain' },
      { text: 'PCOD, thyroid, or metabolic issues', value: 'hormonal' },
      { text: 'Anxiety, insomnia, or stress-related', value: 'anxiety' },
      { text: 'Pregnancy or postpartum recovery', value: 'pregnancy' }
    ]
  },
  {
    id: 5,
    question: 'What\'s your yoga experience level?',
    options: [
      { text: 'Complete beginner, never tried', value: 'beginner' },
      { text: 'Some experience, tried a few classes', value: 'some-experience' },
      { text: 'Intermediate, practice regularly', value: 'intermediate' },
      { text: 'Advanced practitioner', value: 'advanced' },
      { text: 'Yoga teacher or training', value: 'teacher' }
    ]
  }
];

export function getQuizResult(answers: { [key: number]: string }): QuizResult {
  const goal = answers[1];
  const activity = answers[2];
  const time = answers[3];
  const health = answers[4];
  const experience = answers[5];

  // Recommend based on health conditions first (highest priority)
  if (health === 'anxiety') {
    return {
      recommendedSlug: 'yoga-nidra',
      message: 'Yoga Nidra (Yogic Sleep) is perfect for you. This guided practice directly calms the nervous system, reduces anxiety, and brings deep relaxation. Just 45 minutes equals hours of restorative sleep. Our evening sessions (7:30 PM) are ideal for pre-sleep relaxation.'
    };
  }

  if (health === 'back-pain') {
    return {
      recommendedSlug: 'therapeutic-yoga',
      message: 'Therapeutic Yoga is designed exactly for your needs. Our certified therapeutic instructors create custom practices targeting back pain and spinal issues. We also offer Yin Yoga (7 PM) for deep tissue release. Start with a consultation with Dr. Ramesh to assess your condition.'
    };
  }

  if (health === 'hormonal') {
    return {
      recommendedSlug: 'therapeutic-yoga',
      message: 'Therapeutic Yoga combined with our Women\'s Wellness workshops will support hormonal balance. Research shows yoga improves insulin sensitivity, regulates hormones, and restores menstrual cycles. Sunita Agarwal specializes in women\'s health and PCOD management.'
    };
  }

  if (health === 'pregnancy') {
    return {
      recommendedSlug: 'prenatal-yoga',
      message: 'Prenatal Yoga is your perfect match. Sunita Agarwal specializes in safe, nurturing classes for all trimesters. Classes focus on pelvic floor strength, flexibility for labor, breathing techniques for pain management, and emotional support. Offered Tue/Thu/Sat at 9 AM.'
    };
  }

  // Recommend based on primary goal
  if (goal === 'stress-relief') {
    if (experience === 'beginner') {
      return {
        recommendedSlug: 'restorative-yoga',
        message: 'Start with Restorative Yoga for deep nervous system reset. The supported poses and extended relaxation are profoundly calming. Perfect for beginners and those seeking gentle stress relief. Thursday 7 PM with Vikram Mehta.'
      };
    } else if (activity === 'sedentary') {
      return {
        recommendedSlug: 'hatha-yoga',
        message: 'Hatha Yoga is ideal. The slower pace with longer holds in each pose combines physical movement with stress relief. Build strength gently while calming your mind. Multiple daily sessions at 7 AM and 8 PM.'
      };
    } else {
      return {
        recommendedSlug: 'yin-yoga',
        message: 'Yin Yoga will deeply calm your nervous system. Held poses release chronic tension and create space for emotional processing. Perfect for stress relief without intensity. Wednesday & Friday at 7 PM.'
      };
    }
  }

  if (goal === 'fitness') {
    if (activity === 'very-active') {
      return {
        recommendedSlug: 'power-yoga',
        message: 'Power Yoga is made for you—fast-paced, challenging, and fitness-focused. Build lean muscle, increase metabolic rate, and get a complete workout in one hour. Daily 6 AM classes with Priya Nair.'
      };
    } else if (activity === 'moderate') {
      return {
        recommendedSlug: 'vinyasa-flow',
        message: 'Vinyasa Flow combines fitness with meditation. Flowing movement builds strength and cardiovascular fitness while breath-synchronized movement creates mental focus. Perfect progression from your current activity level. 6 PM daily with Ananya Sharma.'
      };
    } else {
      return {
        recommendedSlug: 'hatha-yoga',
        message: 'Hatha Yoga builds strength progressively and safely. You\'ll develop functional fitness while learning proper technique. A perfect foundation before more dynamic practices. 7 AM and 8 PM daily.'
      };
    }
  }

  if (goal === 'flexibility') {
    if (experience === 'beginner') {
      return {
        recommendedSlug: 'hatha-yoga',
        message: 'Hatha Yoga builds flexibility safely with proper alignment. The slower pace allows deep stretching without forcing. You\'ll see significant flexibility improvements in 4-6 weeks. 7 AM, 8 AM, 8 PM daily.'
      };
    } else {
      return {
        recommendedSlug: 'yin-yoga',
        message: 'Yin Yoga targets deep connective tissue for profound flexibility gains. Poses held 3-5 minutes allow passive, deep stretching of hips, hamstrings, and shoulders. Wednesday & Friday 7 PM with Vikram Mehta.'
      };
    }
  }

  if (goal === 'spiritual') {
    if (experience === 'beginner') {
      return {
        recommendedSlug: 'kundalini-yoga',
        message: 'Kundalini Yoga awakens spiritual energy through breath, movement, and mantra. Experience transformation through this ancient technology for consciousness. Don\'t worry about experience—start with our beginner-friendly sessions. Wednesday & Friday 8 PM with Priya Nair.'
      };
    } else {
      return {
        recommendedSlug: 'ashtanga-yoga',
        message: 'Ashtanga Yoga is a complete spiritual path. The repetition of fixed sequences creates deep meditation-in-movement. This traditional practice systematically awakens consciousness. 5:30 AM with Dr. Ramesh Joshi (Monday/Wednesday/Friday).'
      };
    }
  }

  if (goal === 'healing') {
    return {
      recommendedSlug: 'therapeutic-yoga',
      message: 'Therapeutic Yoga is specifically designed for healing. Our certified instructors customize practice for your specific condition. Combine this with Yoga Nidra for nervous system healing and Restorative Yoga for recovery. Book a consultation with Dr. Ramesh.'
    };
  }

  // Default recommendation based on experience and time
  if (time === 'early-morning') {
    return {
      recommendedSlug: 'ashtanga-yoga',
      message: 'Early morning is perfect for Ashtanga Yoga at 5:30 AM. This structured, transformative practice harnesses the spiritual energy of dawn. As the saying goes, "The early bird catches the prana!"'
    };
  }

  if (experience === 'beginner') {
    return {
      recommendedSlug: 'hatha-yoga',
      message: 'Start with Hatha Yoga—the perfect foundation for all yoga styles. The methodical approach and proper alignment instruction will set you up for success in any future practice.'
    };
  }

  if (activity === 'very-active') {
    return {
      recommendedSlug: 'power-yoga',
      message: 'Power Yoga matches your active nature with challenging, dynamic practice. You\'ll appreciate the athletic intensity while gaining yoga\'s deeper benefits.'
    };
  }

  // Fallback recommendation
  return {
    recommendedSlug: 'vinyasa-flow',
    message: 'Vinyasa Flow is a perfect all-around practice. It combines fitness, meditation, and progression in one dynamic experience. Most students find this style engaging and transformative.'
  };
}
