export interface ExperienceItem {
  title: string;
  organization: string;
  period: string;
  logo: string;
  responsibilities: string[];
  github?: string;
}

export const workExperience: ExperienceItem[] = [
  {
    title: "AI/ML Engineer Intern",
    organization: "MobilitiQ",
    period: "May 2026 - Present",
    logo: "/mobilitiq.png",
    responsibilities: [
      "Made our Austin ride-hailing simulation run 19× faster",
      "Built an ambulance simulator that plays out 6,000 emergency calls in 1.8 seconds",
      "Trained AI models that forecast ride demand and decide where idle cars should go",
    ]
  },
  {
    title: "Software Engineer Intern",
    organization: "Novologic",
    period: "May 2025 - August 2025",
    logo: "/novologic.png",
    responsibilities: [
      "Cut the dashboard’s slowest response times by more than half",
      "Launched an AI document assistant that 20+ clients use every day",
      "Cleaned up older code and raised test coverage from 65% to 100%",
    ]
  },
  {
    title: "Software Developer",
    organization: "McMaster MedT",
    period: "Sept 2024 - Present",
    logo: "/medt.png",
    responsibilities: [
      "Helped build CradleWatch, a baby monitor that texts parents when it sees distress",
      "Helped build VALID, a CT scan predictor that won the Responsible AI Award at CUCAI",
    ]
  },
  {
    title: "Machine Learning Developer",
    organization: "McMaster Aerial & Drone Robotics Club",
    period: "Oct 2025 - Present",
    logo: "/drone.png",
    github: "https://github.com/McMaster-Drone-Club",
    responsibilities: [
      "Trained and compared models that spot circular targets, reaching 95% accuracy within 5 m",
      "Test flight code in simulation before it goes near a real drone",
      "Building a LiDAR system that lets a drone follow walls without a full map",
    ]
  },
  {
    title: "Machine Learning Project Member",
    organization: "McMaster Artificial Intelligence Society",
    period: "Oct 2025 - Present",
    logo: "/macai.png",
    github: "https://github.com/McMasterAI-Society/DeepFakeDetector",
    responsibilities: [
      "Improved our vision transformer by 14% through fine-tuning",
      "Helped build a detector that reached up to 96.7% accuracy on public benchmarks",
      "Added heatmaps that show why an image was flagged",
    ]
  },
  {
    title: "Software Developer",
    organization: "McMaster Exoskeleton",
    period: "Oct 2026 - Present",
    logo: "/macexo.jpg",
    github: "https://github.com/macexo/exoskeleton-ml",
    responsibilities: [
      "Trained the model that turns leg sensor readings into hip and knee torques",
      "Found that one person’s data was skewing our results, and set up fairer testing",
      "Caught 5 bugs in the on-device code, including one that swapped two joints",
    ]
  },
  {
    title: "Computer Vision Subteam",
    organization: "McMaster Robosub",
    period: "Feb 2025 - Sep 2025",
    logo: "/robosub.png", // Replace with Robosub logo
    responsibilities: [
      "Researched datasets and hardware to find vision models that suit an underwater robot",
      "Used ROS2 and Gazebo to try ideas in simulation",
    ]
  },
  {
    title: "High School Tutor",
    organization: "Self-Employed",
    period: "Sept 2021 - Present",
    logo: "/book.png", // Replace with book/education icon
    responsibilities: [
      "Help high school students with math, physics and computer science",
      "Focus on core ideas, so they feel confident solving problems on their own",
    ]
  },
  {
    title: "Programming Lead",
    organization: "FIRST Robotics - Sabre Bytes Team 772",
    period: "Feb 2021 - Sept 2023",
    logo: "/first.png", // Replace with FIRST Robotics logo
    responsibilities: [
      "Led 10 programmers writing the robot’s control code in C++",
      "Built a swerve drive that lines up with targets to within 2 degrees",
      "Taught new members C++ and Java",
    ]
  }
];

export const volunteerExperience: ExperienceItem[] = [
  {
    title: "First Year Representative",
    organization: "McMaster Indian Association",
    period: "Sept 2024 - Aug 2025",
    logo: "/MIA-modified.png", // Replace with MIA logo
    responsibilities: [
      "Organized events that shared Indian culture on campus",
      "Teamed up with other student groups to get more people involved",
    ]
  },
  {
    title: "Teaching Assistant",
    organization: "UCMAS Teaching Assistant",
    period: "Sept 2022 - Sept 2024",
    logo: "/ucmas.png", // Replace with UCMAS logo
    responsibilities: [
      "Promoted to teaching assistant after finishing the robotics program",
      "Taught Arduino, circuits and C to students of all levels",
    ]
  },
  {
    title: "President",
    organization: "DECA President",
    period: "Sept 2022 - June 2024",
    logo: "/deca.png", // Replace with DECA logo
    responsibilities: [
      "Led a 30-member chapter",
      "Led a business plan that won at the provincial level",
      "Paired senior and junior members for mentoring",
    ]
  },
];

export const education: ExperienceItem[] = [
  {
    title: "Bachelor of Engineering (B.Eng) in Computer Engineering",
    organization: "McMaster University",
    period: "Sept 2024 - Present",
    logo: "/mcmaster.png", // Replace with McMaster logo
    responsibilities: [
      "3.9 / 4.0 GPA",
      "Dean’s Honour List in first year",
      "$20,000+ in entrance scholarships",
    ]
  },
  {
    title: "Ontario Secondary School Diploma (OSSD)",
    organization: "Sandwich Secondary School",
    period: "Sep 2020 - Jun 2024",
    logo: "/sandwich.png", // Replace with school logo
    responsibilities: [
      "98%+ average across all four years",
      "Led the robotics programming team and the DECA chapter",
      "Varsity soccer captain and peer tutor",
    ]
  }
];
