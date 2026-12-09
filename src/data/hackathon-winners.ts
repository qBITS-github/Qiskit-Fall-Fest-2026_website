export type HackathonWinner = {
  division: "Advanced" | "Beginner";
  trackName: string;
  logoHref?: string;
  projectTitle: string;
  teamName: string;
  summary: string;
  stack: string[];
  members: { name: string; links?: { label: string; href: string }[] }[];
  repositoryHref?: string;
  demoHref?: string;
  demoLabel?: string;
};

/** Replace the clearly marked editorial placeholders with verified team details. */
export const hackathonWinners: HackathonWinner[] = [
  {
    division: "Advanced",
    trackName: "When Can We Trust a Quantum Simulation",
    logoHref: "/team-logos/qtrust.webp",
    projectTitle: "qtrust: Mapping the Trust Boundary of a Quantum Simulation on IBM Fez",
    teamName: "hitman47",
    summary: "We tested when quantum simulations can be trusted on IBM Fez using 18- and 40-qubit patches, repeated runs, and exact and classical checks. The results document limits in hardware accuracy, error extrapolation, repeatability, and verifiability, with no claim of quantum advantage.",
    stack: ["Qiskit", "IBM Fez"],
    members: [
      { name: "Kushagra Singh", links: [{ label: "LinkedIn", href: "https://www.linkedin.com/in/kushagra-singh47/" }] },
      { name: "Krutik Rana", links: [{ label: "LinkedIn", href: "https://www.linkedin.com/in/krutik-rana-658292293/" }] },
    ],
    repositoryHref: "https://github.com/LuciferK47/quantum-trust-boundary",
  },
  {
    division: "Beginner",
    trackName: "Quantum Fingerprint",
    logoHref: "/team-logos/sardines.webp",
    projectTitle: "SwapPrint: Quantum Fingerprinting for Creative Integrity and Tamper Detection",
    teamName: "QFF Bits Sardines",
    summary: "SwapPrint encodes artwork as quantum states and uses the SWAP test to detect and localise edits as small as one pixel and one colour level. It compares three encodings, shot cost, noise, and classical baselines, and includes IBM hardware results and an interactive spot-the-edit challenge.",
    stack: ["Qiskit", "SWAP test", "IBM Marrakesh", "Streamlit"],
    members: [
      { name: "Rashida Baldiwala", links: [{ label: "LinkedIn", href: "https://www.linkedin.com/in/rashida-baldi/" }] },
      { name: "Ansh Varma", links: [{ label: "LinkedIn", href: "https://www.linkedin.com/in/ansh-varma-62b941327/" }] },
      { name: "Darshan Rajagoli", links: [{ label: "LinkedIn", href: "https://www.linkedin.com/in/darshan-rajagoli-981ab525a/" }] },
    ],
    repositoryHref: "https://github.com/darshanrajagoli/qff_bits_sardines",
    demoHref: "https://qffbitssardines-withoutthes.streamlit.app/",
    demoLabel: "Live App",
  },
  {
    division: "Beginner",
    trackName: "Optimize My Chaos",
    logoHref: "/team-logos/groundstate.svg",
    projectTitle: "GroundState: Quantum Timetable Lab",
    teamName: "GroundState",
    summary: "GroundState is an interactive app that solves college timetabling with quantum optimisation. It maps course, room, and slot choices to qubits and scheduling rules to an Ising Hamiltonian, then finds and visualises solutions with VQE, QAOA, and simulated annealing, checking each against an exact brute-force answer.",
    stack: ["VQE", "QAOA", "Simulated Annealing", "Ising Hamiltonian"],
    members: [
      { name: "Priyanshu Kumar", links: [{ label: "LinkedIn", href: "https://www.linkedin.com/in/priyanshu-kumar-911ab8259/" }] },
      { name: "Samir Lokhande", links: [{ label: "LinkedIn", href: "https://in.linkedin.com/in/samir-lokhande-225818163" }] },
    ],
  },
];
