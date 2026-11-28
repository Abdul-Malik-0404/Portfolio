export const projects = [
  {
    id: 'sfugue',
    title: 'sfugue',
    type: 'Distributed WebRTC SFU Chaos & E2EE Failover (FYP)',
    year: '2026',
    description: 'An empirical chaos-engineering testbed designed to measure and minimize End-to-End Encryption (SFrame) cryptographic blackout latency during distributed WebRTC SFU node failures.',
    about: 'sfugue is my Final Year Project—an empirical chaos-engineering testbed and proactive stateful session evacuation engine for distributed WebRTC Selective Forwarding Units (SFUs).\n\nStandard WebRTC platforms suffer from multi-second media freezes and unmeasured SFrame cryptographic blackouts when SFU nodes degrade or crash. sfugue detects the algorithmic "Death Signature" of cascading SFU failures (network jitter, UDP buffer drops, and PLI/NACK keyframe storms) via sub-minute Prometheus telemetry, and orchestrates proactive stateful session migration across containerized Mediasoup (C++) workers using an Apache Kafka control plane and Chaos Mesh on Kubernetes (KinD).',
    techStack: ['TypeScript', 'Node.js', 'Mediasoup (C++)', 'WebRTC / SFrame', 'Kubernetes (KinD)', 'Apache Kafka', 'Prometheus', 'Chaos Mesh'],
    githubLink: 'https://github.com/Abdul-Malik-0404/sfugue',
    media: []
  },
  {
    id: 'jeb',
    title: 'Jeb',
    type: 'AI Job Scout & Resume Tailor',
    year: '2026',
    description: 'An autonomous web dashboard designed to automate the job search process by scraping listings and using AI to generate tailored, ATS-friendly resumes.',
    about: 'Jeb is a minimalist, agentic web dashboard designed to automate the job search and application process. It specializes in finding roles across various regions, analyzing job descriptions against a Master CV, and generating tailored, ATS-friendly resumes.\n\nKey features include automated stealthy job board scraping using Playwright, AI-driven CV rewriting for maximum skill-match using a custom Machine Learning model (trained on a Hugging Face dataset and implemented via FastAPI), and high-fidelity PDF generation via WeasyPrint. The backend leverages FastAPI, Celery for background processing, and PostgreSQL.',
    techStack: ['FastAPI', 'Next.js', 'Custom ML Model', 'Hugging Face', 'PostgreSQL', 'Docker', 'Playwright'],
    githubLink: 'https://github.com/Abdul-Malik-0404/Jeb',
    media: []
  },
  {
    id: 'zawj',
    title: 'Zawj',
    type: 'E2EE App & Autonomous AI Dev Workflow',
    year: '2026',
    description: 'Architected a secure, end-to-end encrypted (E2EE) mobile application with real-time features and an autonomous AI development workflow.',
    about: `Zawj is an individual project that pushes the boundaries of both secure mobile communication and autonomous development. 

I architected a secure, end-to-end encrypted (E2EE) mobile application featuring real-time location mapping, WebRTC video calling, and a shared scheduling system. 

Beyond the application itself, I engineered a complex Agentic AI Workflow using Gemini CLI with specialized autonomous sub-agents to manage CI/CD pipelines, auto-detect/fix build errors, and handle package management. I built an automated CI/CD pipeline via GitHub Actions for seamless Over-The-Air (OTA) app updates directly from the repository, and established a remote, headless monitoring environment using SSH (Mosh) and Tmux to oversee the autonomous AI developer agents in real-time from a mobile device.`,
    techStack: ['React Native', 'WebRTC', 'Gemini CLI', 'GitHub Actions', 'Shell', 'Tmux', 'Mosh'],
    githubLink: null, // Private/Not provided
    media: [] // Placeholder for future media
  },
  {
    id: 'dotfiles',
    title: 'Dotfiles',
    type: 'Arch Linux Configuration',
    year: '2025',
    description: 'Created and maintained personal Arch Linux configurations and scripts. Utilized Shell scripting to optimize the development environment and automate setup tasks.',
    about: 'A comprehensive collection of my personal Arch Linux configurations. This project focuses on creating a highly optimized, keyboard-driven development environment. It leverages Shell scripting to automate system setup, package installation, and environment configuration, ensuring a reproducible and efficient workflow across different machines.',
    techStack: ['Arch Linux', 'Bash', 'Shell', 'Hyprland', 'Neovim'],
    githubLink: 'https://github.com/Abdul-Malik-0404/dotfiles',
    media: []
  },
  {
    id: 'all-rounder',
    title: 'All-rounder',
    type: 'Social Networking App',
    year: '2025',
    description: 'Developed a TypeScript web application tailored for school students in Sri Lanka. Created a platform for sharing extracurricular activities, achievements, and facilitating resource sharing between schools.',
    about: 'All-rounder is a dedicated social networking platform designed specifically for school students in Sri Lanka. The application provides a safe and engaging space for students to showcase their extracurricular achievements, discover upcoming events, and collaborate on inter-school projects. Built with modern web technologies, it emphasizes a clean user interface and seamless resource sharing.',
    techStack: ['TypeScript', 'React', 'Node.js', 'Express.js', 'PostgreSQL'],
    githubLink: 'https://github.com/Abdul-Malik-0404/All-rounder',
    media: []
  },
  {
    id: 'hotkeys',
    title: 'Hotkeys',
    type: 'Cross-Platform Desktop App & System Utility',
    year: '2024 – Present',
    description: 'A lightweight cross-platform desktop application built with Rust and egui for managing global keybindings, media shortcuts, and synthetic key injection across Windows and macOS.',
    about: `Hotkeys is a lightweight, cross-platform desktop application and system utility completely rewritten in Rust for managing global keyboard shortcuts, media playback keys, and synthetic key injection across Windows and macOS.

Originally conceived to emulate missing function keys on compact 60%/65% keyboards, it has evolved into a robust shortcut manager featuring an immediate-mode GUI (egui / eframe), interactive click-to-record keybind mapping, and real-time conflict detection.

Under the hood, Hotkeys runs a headless background daemon on Windows with an on-demand child GUI process communicating over IPC for ~0% idle CPU and minimal RAM overhead. It hooks directly into native OS APIs—Win32 RegisterHotKey and SendInput on Windows, and Carbon RegisterEventHotKey alongside Quartz CGEventPost on macOS—with persistent TOML configuration and automated multi-platform CI/CD release builds via GitHub Actions.`,
    techStack: ['Rust', 'egui / eframe', 'Win32 API', 'macOS Quartz / Carbon', 'IPC', 'TOML'],
    githubLink: 'https://github.com/Abdul-Malik-0404/Hotkeys',
    media: []
  }
];
