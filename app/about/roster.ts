const teamMembers = [
  { name: "Kamal", image: "/team/Kamal-v2.png", role: "Mechanical" },
  { name: "Zain", image: "/team/Zain-v2.png", role: "Software" },
  { name: "Anay", image: "/team/Anay-v2.png", role: "Mechanical" },
  { name: "Surya", image: "/team/Surya-v2.png", role: "Mechanical" },
  { name: "Mithilessh", image: "/team/Mithilessh-v2.png", role: "Software" },
  { name: "Sashank", image: "/team/Sashank-v2.png", role: "Mechanical" },
  { name: "Shreesh", image: "/team/Shreesh-v2.png", role: "Software" },
  { name: "Ishaan", image: "/team/Ishaan-v2.png", role: "Software" },
  { name: "Vivaan", image: "/team/Vivaan-v2.png", role: "Software" },
  { name: "Aryan", image: "/team/Aryan-v2.png", role: "Mechanical" },
  { name: "Arhan", image: null, role: "Software" },
  { name: "Soorya", image: null, role: "Software" },
  { name: "Prasham", image: null, role: "Software" },
];

export const mechanicalMembers = teamMembers.filter((m) => m.role === "Mechanical");
export const softwareMembers = teamMembers.filter((m) => m.role === "Software");

export const mentors = [
  { name: "Arya", image: "/team/Arya-v2.png" },
  { name: "Vikram", image: "/team/Vikram-v2.png" },
];

export const coaches = [
  { name: "Coach Ramana", image: "/team/coach-ramana-v2.png" },
  { name: "Coach Sundar", image: "/team/coach-sundar-v2.png" },
];
