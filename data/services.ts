import { unsplash } from "@/lib/images";
import type { Service } from "@/types";

/**
 * Master service catalog. Every card, detail page, and homepage teaser
 * renders from this single source — no service content is hardcoded
 * into components.
 *
 * Images: `gallery` (the "From the Workshop" section) only ever holds real
 * client photography. `image` (the card cover) uses a real photo where we
 * have one from an actual session; otherwise a topic-matched stock photo
 * fills the cover so no card is left blank.
 */
export const services: Service[] = [
  {
    id: "svc-01",
    slug: "campus-to-corporate",
    title: "SKILL BRIDGE — The Corporate Readiness Bootcamp",
    category: "Career Readiness",
    tagline: "Bridging the gap between learning and the workplace.",
    shortDescription:
      "A 5-day workshop that equips students with the essential soft skills that help them stand apart in competitive workplaces.",
    fullDescription:
      "A 5 day workshop that equips students with the essential soft skills that help them stand apart in competitive workplaces. The workshop covers everything from appearance, emotional intelligence, team building to conflict management. Graduates learn how to navigate the dynamics of corporate roles with clarity and confidence. The primary focus is to equip you with as much knowledge about the workplace and its culture to ensure a smooth transition. Plan, prepare, and power up for your first big role.",
    image: unsplash("photo-1521737604893-d14cc237f11d"),
    icon: "GraduationCap",
    duration: "5 Days",
    mode: "In-Person / Hybrid",
    audience: "Final-year students & fresh graduates",
    learningOutcomes: [
      "Build confidence in expressing ideas clearly.",
      "Enhanced clarity, pronunciation, and tone.",
      "Improved non-verbal communication.",
      "Enhanced professional etiquette.",
      "Better rapport-building.",
    ],
    gallery: [],
    faq: [
      {
        question: "Who should attend Skill Bridge?",
        answer:
          "Final-year students and recent graduates preparing to step into their first corporate role.",
      },
      {
        question: "Is this workshop conducted on campus?",
        answer:
          "Yes — it is designed to run on-campus for colleges, with a hybrid option available for corporate onboarding cohorts.",
      },
      {
        question: "What should participants bring?",
        answer:
          "Just a notebook and an open mind. All workbooks and activity materials are provided on-site.",
      },
    ],
    relatedServices: ["interview-skills", "first-impressions", "communication"],
    cta: "Get in touch with us now and make your first job your best start.",
    featured: true,
  },
  {
    id: "svc-02",
    slug: "communication",
    title: "Confident You",
    category: "Communication",
    tagline: "Clarity in Communication. Confidence in You.",
    shortDescription:
      "Learn to start conversations, keep them flowing, and navigate tricky moments professionally.",
    fullDescription:
      "Great conversations build trust. This workshop teaches how to start conversations, keep them flowing, and navigate tricky moments professionally. Perfect for students, teams, and client-facing roles. It also helps participants understand how to express ideas clearly, confidently, and with purpose. Through interactive activities, they learn how to structure thoughts, speak with presence, and engage their audience—whether in conversations, interviews, or presentations.",
    image: "/gallery/fluentgrid-corporate-jul24-3.jpg",
    icon: "MessageCircle",
    duration: "2 Days",
    mode: "In-Person / Online",
    audience: "Students, teams & client-facing professionals",
    learningOutcomes: [
      "Build confidence in expressing ideas clearly.",
      "Enhanced clarity, pronunciation, and tone.",
      "Improved non-verbal communication.",
      "Enhanced professional etiquette.",
      "Better rapport-building.",
    ],
    gallery: [
      "/gallery/fluentgrid-corporate-jul24-3.jpg",
      "/gallery/fluentgrid-corporate-jul24-6.jpg",
    ],
    faq: [
      {
        question: "Is this suitable for beginners?",
        answer:
          "Yes — Confident You is built for every level, from hesitant first-time speakers to polished professionals refining their edge.",
      },
      {
        question: "Will there be individual feedback?",
        answer:
          "Every participant receives personalised feedback during live practice rounds.",
      },
      {
        question: "Can this be customised for client-facing teams?",
        answer:
          "Absolutely — the workshop is tailored around real scenarios your team faces with clients and stakeholders.",
      },
    ],
    relatedServices: ["public-speaking", "first-impressions", "negotiation-skills"],
    cta: "Get in touch with us now and gain the communication advantage that sets you apart.",
    featured: true,
  },
  {
    id: "svc-03",
    slug: "emotional-intelligence",
    title: "The Emotion Advantage",
    category: "Emotional Intelligence",
    tagline:
      "Where emotions become your greatest strength. Know your emotions. Know your potential.",
    shortDescription:
      "A reflective, introspective workshop that helps individuals understand the emotional patterns that shape their identity.",
    fullDescription:
      "A reflective, introspective workshop designed to help individuals understand the emotional patterns that shape their identity. Perfect for personal development, building self-worth, and gaining emotional clarity.",
    image: "/gallery/fluentgrid-corporate-jan25-2.jpg",
    icon: "HeartHandshake",
    duration: "1 Day",
    mode: "In-Person / Online",
    audience: "Individuals & teams seeking personal growth",
    learningOutcomes: [
      "Practical EI strategies.",
      "Improved self-regulation.",
      "Awareness of emotional impact.",
      "Better responses in difficult situations.",
      "Strengthened empathy and patience.",
    ],
    gallery: ["/gallery/fluentgrid-corporate-jan25-2.jpg"],
    faq: [
      {
        question: "Is this a therapy session?",
        answer:
          "No — this is a skills-based workshop grounded in emotional intelligence frameworks, not a clinical or therapeutic service.",
      },
      {
        question: "Is it suitable for corporate teams?",
        answer:
          "Yes — many teams use it to build empathy and stronger working relationships across departments.",
      },
      {
        question: "How interactive is the session?",
        answer:
          "Highly interactive, with reflective exercises, guided discussion, and self-assessment tools.",
      },
    ],
    relatedServices: ["conflict-management", "work-life-balance", "leadership"],
    cta: "Join now to build the emotional confidence that supports success.",
  },
  {
    id: "svc-04",
    slug: "conflict-management",
    title: "Bridging the Gap",
    category: "Conflict Management",
    tagline: "Transform conflict into collaboration.",
    shortDescription:
      "Equips participants with the mindset and tools to handle disagreements with confidence, empathy, and clarity.",
    fullDescription:
      "Conflicts are inevitable — but they don't have to be destructive. Bridging the Gap equips participants with the mindset and tools to handle disagreements with confidence, empathy, and clarity. Using real-life scenarios and practical frameworks, this workshop helps individuals shift from reaction to resolution.",
    image: "/gallery/fluentgrid-corporate-jan25-1.jpg",
    icon: "Handshake",
    duration: "1 Day",
    mode: "In-Person / Hybrid",
    audience: "Managers, teams & cross-functional groups",
    learningOutcomes: [
      "Learn constructive communication techniques.",
      "Use assertive yet respectful dialogue.",
      "Recognize conflict behaviours and responses.",
      "Gain tools for quick and fair conflict resolution.",
      "Strengthen confidence in conflict settings.",
    ],
    gallery: ["/gallery/fluentgrid-corporate-jan25-1.jpg"],
    faq: [
      {
        question: "Does this work for remote teams?",
        answer:
          "Yes — the frameworks translate directly to virtual settings and hybrid team dynamics.",
      },
      {
        question: "Will real workplace scenarios be used?",
        answer:
          "We incorporate anonymised, real-world scenarios relevant to your team wherever possible.",
      },
      {
        question: "Is this only for managers?",
        answer:
          "No — anyone who collaborates with others benefits, from individual contributors to leadership.",
      },
    ],
    relatedServices: ["emotional-intelligence", "negotiation-skills", "leadership"],
    cta: "Reach out to us and discover the tools to lead conversations toward solutions, not stress.",
  },
  {
    id: "svc-05",
    slug: "leadership",
    title: "The Leadership Edge",
    category: "Leadership",
    tagline: "Lead sharper. Lead smarter.",
    shortDescription:
      "Equips participants with the tools to make better decisions, handle pressure gracefully, and lead with strategic clarity.",
    fullDescription:
      "Great leaders aren't born — they're built. This workshop equips participants with the tools to make better decisions, handle pressure gracefully, and lead with strategic clarity. It blends real-world scenarios with proven frameworks for practical leadership.",
    image: "/gallery/fluentgrid-corporate-jan25-3.jpg",
    icon: "Compass",
    duration: "2 Days",
    mode: "In-Person / Hybrid",
    audience: "Team leads, managers & emerging leaders",
    learningOutcomes: [
      "Enhance strategic thinking and decision-making.",
      "Develop core leadership mindsets and behaviours.",
      "Learn to motivate and influence others.",
      "Transition from managing tasks to leading people.",
      "Learn high-impact leadership behaviours.",
    ],
    gallery: ["/gallery/fluentgrid-corporate-jan25-3.jpg"],
    faq: [
      {
        question: "Is this for first-time managers only?",
        answer:
          "It's built for both first-time managers and experienced leaders looking to sharpen their edge.",
      },
      {
        question: "Are leadership assessments included?",
        answer:
          "Yes — participants complete a self-assessment that anchors the workshop discussions.",
      },
      {
        question: "Can this be delivered as an ongoing leadership series?",
        answer:
          "Yes, this can be structured as a single intensive or a multi-part leadership development series.",
      },
    ],
    relatedServices: ["decision-making", "conflict-management", "time-management"],
    cta: "Lead with purpose and create meaningful change — start here.",
    featured: true,
  },
  {
    id: "svc-06",
    slug: "time-management",
    title: "Plan, Prioritize, Perform",
    category: "Productivity",
    tagline: "It's not about having time, it's about making time.",
    shortDescription:
      "Helps participants understand how to choose their tasks wisely and avoid falling into the trap of busywork.",
    fullDescription:
      "The secret to great time management lies in knowing what deserves your time. This workshop helps participants understand how to choose their tasks wisely and avoid falling into the trap of busywork. Ideal for professionals, teams, and students, this workshop focuses on habits, planning systems, and time-saving tools that elevate daily efficiency.",
    image: unsplash("photo-1600880292089-90a7e086ee0c"),
    icon: "Clock",
    duration: "1 Day",
    mode: "In-Person / Online",
    audience: "Professionals, teams & students",
    learningOutcomes: [
      "Balance personal and professional commitments.",
      "Improve planning and long-term thinking.",
      "Strengthen self-discipline and consistency.",
      "Use prioritization to meet organizational goals.",
      "Identify personal productivity patterns.",
    ],
    gallery: [],
    faq: [
      {
        question: "Will we build an actual planning system?",
        answer:
          "Yes — every participant leaves with a personalised prioritization framework they can apply immediately.",
      },
      {
        question: "Is this workshop tool-specific?",
        answer:
          "No — the principles are tool-agnostic and work with whatever planner, app, or calendar you already use.",
      },
      {
        question: "Can this be run for an entire department?",
        answer: "Yes, it scales well for team and department-wide sessions.",
      },
    ],
    relatedServices: ["goal-setting", "work-life-balance", "decision-making"],
    cta: "Make every minute count — starting today! Connect with us for more details.",
  },
  {
    id: "svc-07",
    slug: "negotiation-skills",
    title: "Win–Win Strategies",
    category: "Communication",
    tagline: "Turn conversations into collaborations.",
    shortDescription:
      "Introduces the art of cooperative negotiation — where the goal is to create solutions that work for everyone.",
    fullDescription:
      "This workshop introduces the art of cooperative negotiation — where your goal is not just to win, but to create solutions that work for everyone. Participants learn how to stay calm, think clearly, and approach discussions with shared purpose. Ideal for teams, students, and professionals who want to create harmony while achieving results.",
    image: unsplash("photo-1552581234-26160f608093"),
    icon: "Scale",
    duration: "1 Day",
    mode: "In-Person / Hybrid",
    audience: "Teams, students & client-facing professionals",
    learningOutcomes: [
      "Identify negotiation moments in real life.",
      "Strengthen persuasion and influence skills.",
      "Negotiate without friction or power struggles.",
      "Build stronger team relationships.",
      "Achieve solutions that everyone supports.",
    ],
    gallery: [],
    faq: [
      {
        question: "Does this cover salary negotiation?",
        answer:
          "Yes — salary and offer negotiation scenarios are included alongside broader workplace negotiation contexts.",
      },
      {
        question: "Is role-play part of the workshop?",
        answer: "Yes, structured role-play is central to building real negotiation confidence.",
      },
      {
        question: "Who benefits most from this workshop?",
        answer:
          "Anyone who regularly negotiates — with clients, vendors, teammates, or in interviews.",
      },
    ],
    relatedServices: ["conflict-management", "communication", "decision-making"],
    cta: "Join us to learn the strategies that turn conflicts into collaboration!",
  },
  {
    id: "svc-08",
    slug: "team-building",
    title: "Together We Achieve",
    category: "Team Building",
    tagline: "When people rise, teams rise.",
    shortDescription:
      "An upbeat, interactive workshop that encourages teams to move beyond coordination into true collaboration.",
    fullDescription:
      "This upbeat and interactive workshop encourages teams to move beyond coordination and step into true collaboration. Participants learn how to support each other's strengths and fill gaps effectively. A structured and practical workshop that gives participants tangible tools to enhance teamwork. You learn how to collaborate effectively, resolve differences, and stay aligned as a team.",
    image: "/gallery/fluentgrid-corporate-jul24-1.jpg",
    icon: "Users",
    duration: "1 Day",
    mode: "In-Person",
    audience: "Intact teams & cross-functional groups",
    learningOutcomes: [
      "Understand core teamwork principles.",
      "Build a supportive and cohesive group culture.",
      "Learn how to give and receive support effectively.",
      "Build strong team communication and coordination.",
      "Strengthen both productivity and relationships.",
    ],
    gallery: [
      "/gallery/fluentgrid-corporate-jul24-1.jpg",
      "/gallery/fluentgrid-corporate-jul24-7.jpg",
    ],
    faq: [
      {
        question: "Is this an outdoor activity-based workshop?",
        answer:
          "It can be delivered indoors or outdoors — activities are adapted to your venue and group size.",
      },
      {
        question: "How large can the group be?",
        answer: "We've successfully run this for groups from 10 to 200+ participants.",
      },
      {
        question: "Can this be paired with a leadership offsite?",
        answer: "Yes, it pairs very well with an offsite or annual team retreat.",
      },
    ],
    relatedServices: ["conflict-management", "leadership", "communication"],
    cta: "Create a team culture where everyone feels seen, valued, and connected. Contact us to learn more!!!",
  },
  {
    id: "svc-09",
    slug: "decision-making",
    title: "The Decision Masterclass",
    category: "Leadership",
    tagline: "Every choice shapes your future.",
    shortDescription:
      "Teaches participants how to make decisions aligned with their goals, values, and long-term success.",
    fullDescription:
      "A results-driven workshop that teaches participants how to make decisions aligned with their goals, values, and long-term success. A comprehensive workshop that teaches practical frameworks, real-world techniques, and critical thinking strategies for effective decision-making. Participants learn how to assess risks, predict outcomes, and avoid common decision traps.",
    image: unsplash("photo-1454165804606-c3d57bc86b40"),
    icon: "GitBranch",
    duration: "1 Day",
    mode: "In-Person / Online",
    audience: "Professionals & teams facing complex decisions",
    learningOutcomes: [
      "Use decision-making models like SWOT, pros/cons, and cost-benefit.",
      "Improve analytical thinking.",
      "Make faster, more effective decisions.",
      "Build an action-oriented mindset.",
      "Handle complex decisions confidently.",
    ],
    gallery: [],
    faq: [
      {
        question: "Are frameworks like SWOT taught from scratch?",
        answer:
          "Yes — no prior knowledge needed, every framework is taught with hands-on application.",
      },
      {
        question: "Is this relevant for personal decisions too?",
        answer:
          "Absolutely — the frameworks apply equally to career, financial, and personal life decisions.",
      },
      {
        question: "Will we practice on real decisions?",
        answer: "Yes, participants bring a real decision to work through during the session.",
      },
    ],
    relatedServices: ["leadership", "time-management", "negotiation-skills"],
    cta: "Step into clarity — and leave indecision behind.",
  },
  {
    id: "svc-10",
    slug: "interview-skills",
    title: "The Confident Candidate",
    category: "Career Readiness",
    tagline: "Show them why you're the right choice.",
    shortDescription:
      "A complete interview preparation workshop with frameworks, real-time practice, and feedback.",
    fullDescription:
      "A complete interview preparation workshop, where participants learn frameworks, do real-time practice, and receive feedback to sharpen their communication. Perfect for nervous speakers or first-time interviewees, this workshop helps participants overcome anxiety, build poise, and speak with clarity. It teaches them simple techniques to stay calm, structured, and confident throughout the interview.",
    image: unsplash("photo-1560439514-4e9645039924"),
    icon: "Briefcase",
    duration: "1 Day",
    mode: "In-Person / Online",
    audience: "Job seekers, students & career switchers",
    learningOutcomes: [
      "Build a pre-interview preparation plan.",
      "Improve body language, tone, and grooming.",
      "Learn frameworks to answer questions effectively.",
      "Understand what interviewers evaluate.",
      "Practice real interview situations.",
      "Present strengths confidently and naturally.",
    ],
    gallery: [],
    faq: [
      {
        question: "Do participants get mock interviews?",
        answer:
          "Yes — every participant goes through at least one recorded mock interview with feedback.",
      },
      {
        question: "Is this useful for experienced professionals too?",
        answer:
          "Yes, the frameworks scale from entry-level interviews to senior leadership panels.",
      },
      {
        question: "Can this be done one-on-one?",
        answer: "Yes, private one-on-one interview coaching sessions are available on request.",
      },
    ],
    relatedServices: ["first-impressions", "communication", "campus-to-corporate"],
    cta: "Step into interviews with confidence, not fear. Join us to crack every interview—with clarity, skill, and strategy.",
    featured: true,
  },
  {
    id: "svc-11",
    slug: "first-impressions",
    title: "The Power of Presence",
    category: "Career Readiness",
    tagline: "Stand out the moment you walk in.",
    shortDescription:
      "Teaches participants how to look confident, make strong eye contact, and use intentional gestures.",
    fullDescription:
      "First impressions are often formed before you speak. This workshop teaches participants how to look confident, make strong eye contact, and use intentional gestures to create positive impressions everywhere—from classrooms to boardrooms. This workshop helps participants understand the psychology of first impressions and how to create an immediate positive impact through appearance, communication, and behaviour. Perfect for students, professionals, and anyone who wants to present themselves with confidence.",
    image: "/gallery/fluentgrid-corporate-jul24-2.jpg",
    icon: "Sparkles",
    duration: "Half Day",
    mode: "In-Person",
    audience: "Students & early-career professionals",
    learningOutcomes: [
      "Understand the science behind first impressions.",
      "Make introductions that impress.",
      "Project credibility and confidence.",
      "Enhance grooming and etiquette.",
      "Strengthen personal branding.",
    ],
    gallery: ["/gallery/fluentgrid-corporate-jul24-2.jpg"],
    faq: [
      {
        question: "Does this include grooming guidance?",
        answer:
          "Yes — professional grooming and dressing etiquette is covered alongside behavioural presence.",
      },
      {
        question: "Is this a one-time session?",
        answer: "It's typically delivered as a focused half-day session, ideal as a standalone or add-on.",
      },
      {
        question: "Can this be combined with interview prep?",
        answer: "Yes, it pairs naturally with The Confident Candidate interview workshop.",
      },
    ],
    relatedServices: ["interview-skills", "body-language", "personal-branding"],
    cta: "Learn the secrets to creating lasting impact instantly. Step into every room with confidence and grace.",
  },
  {
    id: "svc-12",
    slug: "work-life-balance",
    title: "The Balance Reset",
    category: "Personal Growth",
    tagline: "Recover. Rebuild. Rise.",
    shortDescription:
      "Helps participants go beyond simply coping with life's demands and start thriving.",
    fullDescription:
      "This workshop teaches participants to go beyond simply coping with life's demands and start thriving. With a focus on mindset, boundaries, and emotional regulation, it helps them achieve more without sacrificing wellbeing.",
    image: "/gallery/fluentgrid-corporate-jul24-5.jpg",
    icon: "Leaf",
    duration: "Half Day",
    mode: "In-Person / Online",
    audience: "Professionals & teams navigating burnout",
    learningOutcomes: [
      "Build routines that support physical and mental wellbeing.",
      "Strengthen self-care practices.",
      "Set healthy boundaries at work and home.",
      "Build recovery strategies for mind and body.",
      "Reset routines for better productivity and wellbeing.",
    ],
    gallery: ["/gallery/fluentgrid-corporate-jul24-5.jpg"],
    faq: [
      {
        question: "Is this a wellness retreat?",
        answer:
          "No — this is a practical, skills-based workshop focused on boundaries and sustainable routines, not a retreat.",
      },
      {
        question: "Will we create a personal action plan?",
        answer: "Yes, every participant leaves with a personal Balance Blueprint.",
      },
      {
        question: "Is this suitable for entire organizations?",
        answer: "Yes, it's often run as part of an organization's wellbeing initiative.",
      },
    ],
    relatedServices: ["emotional-intelligence", "time-management", "goal-setting"],
    cta: "Ready to take control of your time and energy. Reach out to us to build your personal Balance Blueprint today.",
  },
  {
    id: "svc-13",
    slug: "body-language",
    title: "Power Presence",
    category: "Personal Growth",
    tagline: "Walk in with presence. Walk out with respect.",
    shortDescription:
      "Participants learn the importance of body posture, movement, energy control, and spatial awareness.",
    fullDescription:
      "Presence isn't just about confidence—it's about intention. Participants will learn the importance of body posture, movement, energy control, and spatial awareness and how it can influence a room.",
    image: unsplash("photo-1524178232363-1fb2b075b655"),
    icon: "PersonStanding",
    duration: "Half Day",
    mode: "In-Person",
    audience: "Professionals, speakers & students",
    learningOutcomes: [
      "Understand key principles of body language.",
      "Improve confidence through posture and presence.",
      "Learn to read others' non-verbal cues.",
      "Read emotions through facial and body cues.",
      "Use body language strategically in conversations.",
    ],
    gallery: [],
    faq: [
      {
        question: "Is video analysis part of this workshop?",
        answer: "Yes — participants review recorded practice clips to spot habits and refine presence.",
      },
      {
        question: "Does this help with virtual meetings too?",
        answer: "Yes, camera presence and on-screen body language are specifically addressed.",
      },
      {
        question: "Who is this best suited for?",
        answer: "Anyone who wants their physical presence to match their expertise and confidence.",
      },
    ],
    relatedServices: ["first-impressions", "public-speaking", "personal-branding"],
    cta: "Reach out to us to own your space—be the person people notice for the right reasons.",
  },
  {
    id: "svc-14",
    slug: "goal-setting",
    title: "The Goal Map Workshop",
    category: "Productivity",
    tagline: "Your path to success starts with a map.",
    shortDescription:
      "Participants design their personalized 'Goal Map' — identifying priorities, values, timelines, and obstacles.",
    fullDescription:
      "This structured workshop takes participants through designing their personalized \"Goal Map.\" They identify priorities, values, timelines, and obstacles—creating a clear visual plan that keeps them on track.",
    image: "/gallery/goal-setting-vision-board-bml-jan26-1.jpg",
    icon: "Target",
    duration: "Half Day",
    mode: "In-Person / Online",
    audience: "Individuals, students & teams",
    learningOutcomes: [
      "Visualize goals with a clear structure.",
      "Identify resources, timelines, and potential challenges.",
      "Develop detailed action steps.",
      "Build long-term clarity and consistency.",
      "Build confidence and self-belief.",
    ],
    gallery: [
      "/gallery/goal-setting-vision-board-bml-jan26-1.jpg",
      "/gallery/goal-setting-vision-board-bml-jan26-3.jpg",
      "/gallery/goal-setting-bml-dec23-2.jpg",
      "/gallery/goal-setting-bml-dec23-3.jpg",
    ],
    faq: [
      {
        question: "Do participants leave with a physical goal map?",
        answer: "Yes — each participant creates and keeps their own visual Goal Map.",
      },
      {
        question: "Is this for career goals only?",
        answer: "No, it covers career, personal, academic, and life goals holistically.",
      },
      {
        question: "How is progress tracked afterward?",
        answer: "We provide a simple follow-up framework participants can use independently.",
      },
    ],
    relatedServices: ["time-management", "decision-making", "work-life-balance"],
    cta: "Map your success—create the plan that takes you where you want to go. Connect with us to help you.",
  },
  {
    id: "svc-15",
    slug: "public-speaking",
    title: "Speak Sharp",
    category: "Communication",
    tagline: "Speak clearly. Stand out. Be clear. Be heard. Be remembered.",
    shortDescription:
      "A public speaking workshop for those who want to speak smart and confidently in front of a crowd.",
    fullDescription:
      "A public speaking workshop for those who want to speak smart and confidently in front of a group of people or a large crowd. This workshop builds powerful stage presence. Participants learn how to walk, stand, speak, and interact with confidence. They discover techniques used by impactful speakers to capture attention and keep audiences engaged.",
    image: unsplash("photo-1556761175-5973dc0f32e7"),
    icon: "Mic",
    duration: "2 Days",
    mode: "In-Person",
    audience: "Students, professionals & aspiring speakers",
    learningOutcomes: [
      "Overcome stage fright and nervousness.",
      "Master voice modulation and clarity.",
      "Learn engagement techniques that hold attention.",
      "Strengthen delivery for professional settings.",
      "Build confidence in client or academic presentations.",
    ],
    gallery: [],
    faq: [
      {
        question: "Will I speak in front of the group?",
        answer: "Yes — live practice in front of the group, with supportive coaching, is central to the workshop.",
      },
      {
        question: "Is this only for large-audience speaking?",
        answer: "No, the techniques apply equally to small meetings, client pitches, and large stages.",
      },
      {
        question: "Is stage fright really addressed?",
        answer: "Yes, we use proven techniques specifically to manage nerves and stage fright.",
      },
    ],
    relatedServices: ["body-language", "communication", "first-impressions"],
    cta: "We help you stand out by the way you speak. Make your words matter—speak with true impact.",
  },
  {
    id: "svc-17",
    slug: "dining-etiquette",
    title: "Charming at the Table",
    category: "Personal Branding",
    tagline: "Confidence extends to every table you sit at.",
    shortDescription:
      "A hands-on, multi-course dining etiquette experience teaching table manners, social grace, and confident conduct in formal settings.",
    fullDescription:
      "A hands-on, multi-course fine dining etiquette workshop teaching table manners, social grace, and confident conduct in formal settings. Popular with young learners and their parents alike, the session walks participants through a real multi-course meal, covering everything from cutlery and posture to conversation — so formal settings never feel intimidating again.",
    image: "/gallery/dining-etiquette-avenue222-jun26-4.jpg",
    icon: "UtensilsCrossed",
    duration: "Half Day",
    mode: "In-Person",
    audience: "Children & young learners (10+), families",
    learningOutcomes: [
      "Master formal dining etiquette across a multi-course meal.",
      "Build confidence in social and formal settings.",
      "Understand the reasoning behind etiquette, not just the rules.",
      "Practice conversation and posture in a real dining setting.",
    ],
    gallery: [
      "/gallery/dining-etiquette-avenue222-jun26-4.jpg",
      "/gallery/dining-etiquette-avenue222-jun26-5.jpg",
      "/gallery/dining-etiquette-avenue222-jun26-3.jpg",
      "/gallery/dining-etiquette-avenue222-jun26-6.jpg",
    ],
    faq: [
      {
        question: "What age group is this designed for?",
        answer:
          "Primarily children and young learners aged 10 and up, though the same format works well for teens and adults new to formal dining.",
      },
      {
        question: "Is there an actual meal involved?",
        answer:
          "Yes — the workshop is built around a real multi-course meal so participants practice etiquette as they'll actually use it.",
      },
      {
        question: "Do parents attend too?",
        answer:
          "Parents are welcome to observe, and the workshop can be adapted as a family session on request.",
      },
    ],
    relatedServices: ["first-impressions", "body-language", "personal-branding"],
    cta: "Give them the confidence to walk into any room — and any table. Book a session today.",
  },
  {
    id: "svc-18",
    slug: "personal-branding",
    title: "Personal Branding",
    category: "Personal Branding",
    tagline: "Build a presence that reflects your potential.",
    shortDescription:
      "A practical personal branding program that helps you build a confident, credible professional presence.",
    fullDescription:
      "A practical personal branding program designed for students, professionals, entrepreneurs, and leaders who want to build a confident professional presence. Drawing on corporate experience and globally recognized learning frameworks, this workshop helps participants strengthen their communication, executive presence, first impressions, and personal brand to create lasting professional impact.",
    image: unsplash("photo-1573496359142-b8d87734a5a2"),
    icon: "Sparkles",
    duration: "1 Day",
    mode: "In-Person / Online",
    audience: "Students, professionals, entrepreneurs & leaders",
    learningOutcomes: [
      "Build a strong and authentic personal brand.",
      "Develop executive presence and professional confidence.",
      "Understand how first impressions influence opportunities.",
      "Strengthen communication and personal presentation.",
      "Align your personal brand with your career goals.",
      "Build credibility, influence, and lasting professional impact.",
    ],
    gallery: [],
    faq: [
      {
        question: "What is Personal Branding?",
        answer:
          "Personal branding is the way you present yourself through your communication, behaviour, confidence, and professional presence. It helps you build credibility, trust, and a lasting impression.",
      },
      {
        question: "Who is this program for?",
        answer:
          "Students, job seekers, professionals, entrepreneurs, and leaders who want to strengthen their professional identity and personal impact.",
      },
      {
        question: "Is it only about appearance?",
        answer:
          "No. Personal branding goes beyond appearance. It includes communication, executive presence, confidence, behaviour, body language, and creating a lasting professional impression.",
      },
    ],
    relatedServices: ["first-impressions", "body-language", "dining-etiquette"],
    cta: "Ready to build a personal brand that opens new opportunities?",
  },
];

export function getServiceBySlug(slug: string): Service | undefined {
  return services.find((service) => service.slug === slug);
}

export function getRelatedServices(service: Service): Service[] {
  return service.relatedServices
    .map((slug) => getServiceBySlug(slug))
    .filter((s): s is Service => Boolean(s));
}

export const serviceCategories = Array.from(
  new Set(services.map((service) => service.category))
);
