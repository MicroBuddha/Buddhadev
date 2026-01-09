export const portfolioData = {
  personalInfo: {
    name: "Buddhadev Goswami",
    title: "PhD Researcher in Digital Health",
    institution: "Indian Institute of Technology Bombay",
    email: "buddhadev@iitb.ac.in",
    phone: "+91-8653607036",
    address: "B20- Kresit Building, IIT Bombay, Mumbai - 400076",
    webpage: "https://buddhadev.github.io",
    bio: "PhD researcher specializing in Computer Vision for Healthcare and Biological Data Analysis at IIT Bombay's Koita Centre for Digital Health. My research focuses on developing deep learning solutions for medical imaging, particularly in oral cancer detection and blood cell analysis."
  },

  researchInterests: [
    "Computer Vision for Healthcare",
    "Biological Data Analysis",
    "Medical Image Segmentation",
    "Deep Learning for Diagnostics"
  ],

  education: [
    {
      degree: "Ph.D. in Digital Health",
      institution: "Indian Institute of Technology Bombay",
      location: "Mumbai, Maharashtra",
      duration: "August 2022 - Present",
      gpa: "8.64/10.0"
    },
    {
      degree: "M.Tech. in Biomedical Engineering",
      institution: "Indian Institute of Technology Bombay",
      location: "Mumbai, Maharashtra",
      duration: "Completed July 2022",
      gpa: "8.44/10.0"
    }
  ],

  publications: [
    {
      id: 1,
      year: 2025,
      title: "Classification of Oral Potentially Malignant Disorders Using Multimodal Feature Integration",
      authors: "Goswami, B., Neogi, S., Nagar, S., Punjabi, N., & Gudi, R.",
      venue: "Proc. 22nd IEEE Int. Symp. Biomed. Imaging (ISBI)",
      type: "Poster",
      codeLink: "#",
      paperLink: "#"
    },
    {
      id: 2,
      year: 2025,
      title: "OPMD Classification Using a Mixture of Experts Framework",
      authors: "Goswami, B., Sudhakar, S., Nagar, S., Punjabi, N., & Gudi, R.",
      venue: "Proc. 22nd IEEE Int. Symp. Biomed. Imaging (ISBI)",
      type: "Poster",
      codeLink: "#",
      paperLink: "#"
    },
    {
      id: 3,
      year: 2024,
      title: "Classifier Enhanced Deep Learning Model for Erythroblast Differentiation with Limited Data",
      authors: "Goswami, B., Somaraj, A. B., Chakrabarti, P., Gudi, R., & Punjabi, N.",
      venue: "Proc. 27th International Conference on Pattern Recognition (ICPR), Kolkata, India",
      type: "Conference",
      codeLink: "#",
      paperLink: "#"
    },
    {
      id: 4,
      year: 2024,
      title: "Detection of Oral Potentially Malignant Lesions through Transformer-based Segmentation Models",
      authors: "Goswami, B., Hazra, S., Das, S., Nagar, S. R., Gudi, R., & Punjabi, N.",
      venue: "Proc. 27th International Conference on Pattern Recognition (ICPR), Kolkata, India",
      type: "Conference",
      codeLink: "#",
      paperLink: "#"
    }
  ],

  projects: [
    {
      id: 1,
      title: "OPMD Detection & Segmentation",
      description: "Developed transformer-based segmentation models (MedSAM, SegFormer-B5) for detecting Oral Potentially Malignant Lesions from clinical images, improving boundary localization and lesion identification.",
      technologies: ["PyTorch", "Transformers", "Medical Imaging", "Segmentation"],
      codeLink: "#",
      status: "Published - ICPR 2024",
      type: "computational"
    },
    {
      id: 2,
      title: "Erythroblast Stage Classification",
      description: "Classifier-enhanced deep learning framework for differentiating erythroblast stages from blood smear images with limited data, combining CNN-based feature extraction with traditional ML classifiers.",
      technologies: ["CNN", "Scikit-learn", "PyTorch", "Medical Imaging"],
      codeLink: "#",
      status: "Published - ICPR 2024",
      type: "computational"
    },
    {
      id: 3,
      title: "OPMD Classification - Mixture of Experts",
      description: "Implements a Mixture of Experts framework for improved classification performance on OPMD datasets, leveraging ensemble learning techniques.",
      technologies: ["Deep Learning", "Ensemble Methods", "PyTorch"],
      codeLink: "#",
      status: "Published - ISBI 2025",
      type: "computational"
    },
    {
      id: 4,
      title: "OPMD Feature Extraction & Analysis",
      description: "Extraction of handcrafted features including Haralick texture, Hu moments, and hyperspectral features for OPMD classification and analysis.",
      technologies: ["Feature Engineering", "OpenCV", "Image Processing"],
      codeLink: "#",
      status: "Research",
      type: "computational"
    }
  ],

  biologicalProjects: [
    {
      id: 1,
      title: "Post Translational Modifications of Malarial Parasite",
      description: "Using 'omics' to study clinical features of Haematological Infectious Diseases. Identifying and analyzing stage-specific Post-Translational Modifications (PTMs) in the malarial parasite and identifying relevant ones for further analysis using bioinformatics platforms.",
      technologies: ["Proteomics", "Bioinformatics", "MaxQuant", "Perseus", "MS Excel", "PTM Analysis"],
      duration: "M.Tech Project (Ongoing)",
      type: "biological"
    },
    {
      id: 2,
      title: "Structural Variability of β-globin Subunits in Thalassaemia",
      description: "Bioinformatics analysis of common mutations in the Beta-globin gene responsible for Thalassaemia. Predicted loss of function and structural changes caused by these mutations using various bioinformatics platforms and software.",
      technologies: ["Bioinformatics", "Structural Analysis", "Gene Mutation Analysis", "Protein Modeling"],
      duration: "M.Sc Project (Jan 2015 - Jul 2015)",
      type: "biological"
    },
    {
      id: 3,
      title: "Measuring Deformability of Single Red Blood Cells",
      description: "Reviewed research publications and studied different non-microfluidic techniques to measure red blood cell deformability. Focused on understanding various measurement methodologies and their applications in clinical settings.",
      technologies: ["Cell Biology", "Non-microfluidic Techniques", "Literature Review", "RBC Analysis"],
      duration: "Seminar Project (Oct 2020 - Dec 2020)",
      type: "biological"
    }
  ],

  experience: [
    {
      id: 1,
      role: "PhD Researcher",
      organization: "Koita Centre for Digital Health, IIT Bombay",
      duration: "August 2022 - Present",
      location: "Mumbai, India",
      type: "research",
      responsibilities: [
        "Developed transformer-based models for detecting oral potentially malignant lesions from photographic images",
        "Implemented and optimized deep learning models using PyTorch and CUDA",
        "Published research in top-tier conferences (ICPR, ISBI)",
        "Mentored 20+ students in Computer Vision applications for healthcare"
      ]
    },
    {
      id: 2,
      role: "Research Mentor",
      organization: "Koita Centre for Digital Health",
      duration: "2023 - 2025",
      location: "Mumbai, India",
      type: "teaching",
      responsibilities: [
        "Guided over 20 students in DH 307: Research and Development Projects",
        "Focused on Computer Vision applications in healthcare",
        "Supervised project development and research methodology"
      ]
    },
    {
      id: 3,
      role: "Workshop Instructor",
      organization: "IIT Bombay",
      duration: "March 2025",
      location: "Mumbai, India",
      type: "teaching",
      responsibilities: [
        "Conducted two hands-on workshops on Computer Vision for Healthcare (250+ attendees)",
        "Digital Health Horizons: Image preprocessing, segmentation, feature extraction",
        "Digital Health Applications: AI in oral health diagnosis, classification models"
      ]
    },
    {
      id: 4,
      role: "Teaching Assistant - Biomedical Engineering",
      organization: "Indian Institute of Technology Bombay",
      duration: "2021 - 2022",
      location: "Mumbai, India",
      type: "teaching",
      responsibilities: [
        "Assisted in B101: Introduction to Biology for Engineers",
        "Helped engineering students understand fundamental biology concepts",
        "Conducted tutorials and lab sessions"
      ]
    },
    {
      id: 5,
      role: "Community Manager (Part-Time Contract)",
      organization: "Curatio Networks Inc.",
      duration: "March 2018 - 2023",
      location: "Remote (Canada)",
      type: "work",
      responsibilities: [
        "Supported patients with Thalassemia through community engagement and digital support",
        "Facilitated discussions and posted evidence-based content",
        "Acted as liaison between community and technical/design teams",
        "Managed daily tracking and reporting of community engagement metrics"
      ]
    }
  ],

  skills: {
    "Machine Learning & AI": [
      "PyTorch",
      "TensorFlow",
      "Scikit-learn",
      "OpenCV",
      "Deep Learning",
      "Computer Vision"
    ],
    "Programming & Data": [
      "Python",
      "R",
      "SQL",
      "NumPy",
      "Pandas",
      "Matplotlib"
    ],
    "Biology & Healthcare": [
      "Microbiology",
      "Proteomics",
      "Bioinformatics",
      "Biological Data Analysis",
      "Medical Imaging"
    ],
    "Tools & Platforms": [
      "Git",
      "Linux",
      "LaTeX",
      "MS Office",
      "CUDA"
    ]
  },

  awards: [
    {
      id: 1,
      title: "ICPR (IAPR) Travel Grant",
      description: "Received based on publication",
      year: "2024"
    },
    {
      id: 2,
      title: "ICMR-JRF Qualified in Lifesciences",
      description: "All India Rank: 125",
      year: "2021"
    },
    {
      id: 3,
      title: "CSIR-UGC NET Qualified in Lifesciences",
      description: "All India Rank: 175",
      year: "2024"
    },
    {
      id: 4,
      title: "GATE Qualified in Biotechnology",
      description: "All India Rank: 963",
      year: "2018"
    }
  ]
};
