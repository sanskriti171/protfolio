export const skillsData = {
  wetLab: [
    { name: "PCR Amplification", level: "Intermediate", detail: "Polymerase Chain Reaction for DNA sequence replication & analysis." },
    { name: "Bacterial Culturing", level: "Advanced", detail: "Aseptic inoculation, streaking for isolation, and growth optimization." },
    { name: "Gel Electrophoresis", level: "Intermediate", detail: "Agarose gel prep and visualization of DNA fragments." },
    { name: "Gram Staining & Microscopy", level: "Advanced", detail: "Identification of bacteria morphology under light microscope." },
    { name: "Media Preparation", level: "Advanced", detail: "Autoclaving, compounding nutrient agar, selective/differential media." },
    { name: "Aseptic Techniques", level: "Advanced", detail: "Strict biosafety cabinet operations to maintain sterile environments." }
  ],
  dryLab: [
    { name: "Python Scripting", level: "Intermediate", detail: "Data cleaning, automating analysis, and script writing." },
    { name: "Biopython", level: "Intermediate", detail: "Parsing FASTA/GENBANK records, sequence operations, and NCBI querying." },
    { name: "Sequence Alignment (BLAST)", level: "Advanced", detail: "Local and web-based BLAST query execution for species identification." },
    { name: "JavaScript / HTML / CSS", level: "Intermediate", detail: "Building responsive, modern, interactive web user interfaces." },
    { name: "Git & GitHub", level: "Intermediate", detail: "Version control, branching, and open-source project contributions." },
    { name: "Vibe Coding", level: "Advanced", detail: "Rapid prototyping, brainstorming, and code iteration with AI agents." }
  ]
};

export const timelineEvents = [
  {
    id: 1,
    title: "4th Year BSc Microbiology",
    category: "education",
    date: "2022 - Present",
    institution: "University Department of Microbiology",
    description: "Deep dive into molecular biology, clinical microbiology, genetic engineering, immunology, and bioinformatics.",
    highlights: ["Top-tier practical lab assessments", "Coursework in bioinformatics and genomics", "Wet lab operations"]
  },
  {
    id: 2,
    title: "Bacterial Genome Analysis Project",
    category: "dry-lab",
    date: "Spring 2026",
    institution: "Bioinformatics Coursework / Personal Project",
    description: "Developed a Biopython-based tool to parse genomic sequences, analyze GC content distribution, and identify transcription start sites.",
    highlights: ["Automated GC plotting in Python", "Identified 12 novel promoter sequences", "Integrated with NCBI Entrez databases"]
  },
  {
    id: 3,
    title: "Molecular Identification Lab Project",
    category: "wet-lab",
    date: "Winter 2025",
    institution: "Molecular Biology Lab",
    description: "Identified unknown bacterial isolates using PCR amplification of the 16S rRNA gene, followed by agarose gel electrophoresis and BLAST sequencing analysis.",
    highlights: ["Successful gel isolation", "Dry lab sequence matching with 99.8% homology", "Documented in a comprehensive lab journal"]
  },
  {
    id: 4,
    title: "Vibe Coding & Web Prototypes",
    category: "dry-lab",
    date: "2025 - 2026",
    institution: "Personal Sandbox",
    description: "Created interactive bioinformatics visualizers and student tools using Vanilla JS, experimenting with canvas simulations and animations.",
    highlights: ["Designed interactive DNA-to-RNA transcription tool", "Integrated real-time search filters in complex datasets", "Optimized browser canvas for bioluminescent cell simulations"]
  }
];
