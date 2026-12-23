export const profile = {
  name: 'Jordan Bailey',
  subtitle: 'MSCS student at Georgia Tech',
  email: 'jordanbaileypmp@gmail.com',
  github: 'https://github.com/jordanbailey00',
  linkedin: 'https://www.linkedin.com/in/jordanbaileypm',
  twitter: 'https://x.com/jordansb_',
};

// Where the "message me" page sends messages on the live site: the inbox
// Worker in worker/. Local development always uses the dev server's inbox.
export const messageEndpoint = 'https://inbox.jordanbailey.dev/messages';

export const projects = [
  // A project without a `repo` is a private repository: it gets no Code link.
  {
    slug: 'equal-machinery', repo: 'f1-driver-skill-model', title: 'Equal Machinery',
    category: 'Mathematical modeling', badge: '',
    image: 'equal-machinery.webp', alt: 'Skill estimates for 204 Formula 1 drivers drawn as overlapping probability curves, stacked by rank from Michael Schumacher down',
    description: 'Who is the fastest Formula 1 driver if everyone has the same car? A Bayesian model that chains 15,000 teammate duels into one skill scale for every driver since 1990.',
    detail: 'Measuring Formula 1 drivers without the car.',
    tools: 'Python · NumPy · SciPy · D3',
    demo: 'https://f1-equal-machinery.vercel.app/', demoLabel: 'Explore',
  },
  {
    slug: 'abyss', title: 'Abyss',
    category: 'Reinforcement learning', badge: '',
    image: 'abyss.webp', alt: 'A diver standing at an anvil in a dark stone dungeon lit by pools of lava',
    description: 'A fast exploration benchmark for single- and multi-agent reinforcement learning. Every dungeon is generated from scratch, always solvable, and scored against a known solution.',
    detail: 'Teaching agents to explore, one dungeon at a time.',
    tools: 'C · CUDA · PufferLib · Raylib',
  },
  {
    slug: 'formula-1-trainer', title: 'Formula 1 Trainer',
    category: 'Simulation', badge: '',
    image: 'formula-1-trainer.webp', alt: 'Airflow lines streaming over a 2026 Formula 1 car colored by surface pressure',
    description: 'A Formula 1 simulator built on the 2026 regulations and checked against real qualifying laps. Agents can learn energy use, race strategy, car design, and driving.',
    detail: 'A 2026 Formula 1 simulator for training agents.',
    tools: 'Python · C · CUDA · Gymnasium · Raylib',
  },
  {
    slug: 'forever-arena', title: 'Forever Arena',
    category: 'Games', badge: '',
    image: 'forever-arena.webp', alt: 'An orc warrior and a human mage fighting a one-on-one match in the Gurubashi Arena',
    description: 'Online 1v1 arena matches for World of Warcraft: Forever, in the browser. Pick a class, spec, and talents, then fight another player in the Gurubashi Arena.',
    detail: 'One-on-one arena fights, right in the browser.',
    tools: 'TypeScript · Three.js · Node.js · WebSockets',
  },
  {
    slug: 'forever-combat-sim', title: 'Forever Combat Sim',
    category: 'Games', badge: '',
    image: 'forever-combat-sim.webp', alt: 'A fire mage casting Fireball at a training dummy in the Gurubashi Arena',
    description: 'A playable World of Warcraft: Forever combat simulator. Try every class and spec at level 60 on training dummies, or simulate thousands of fights to compare damage.',
    detail: 'Every class at level 60, no leveling required.',
    tools: 'TypeScript · Three.js · Python',
    demo: 'https://wow-forever-sim.vercel.app/',
  },
  {
    slug: 'f1-visualiz3r', repo: 'f1-visualiz3r', title: 'f1 visualiz3r',
    category: 'Interactive 3D', badge: '',
    image: 'f1-visualiz3r.webp', alt: 'A 2026 Formula 1 car in McLaren orange, pulled apart in 3D to show its engine, floor, and suspension',
    description: 'Take a Formula 1 car apart in 3D, right in the browser. Seven cars cover each set of regulations since 1998, and every part tells you what it does.',
    detail: 'Seven eras of Formula 1 cars, taken apart in 3D.',
    tools: 'TypeScript · React · Three.js · Next.js',
    demo: 'https://f1-visualiz3r.vercel.app/',
  },
  {
    slug: 'visualiz3r', repo: 'visualiz3r', title: 'visualiz3r',
    category: 'Interactive 3D', badge: '',
    image: 'visualiz3r.webp', alt: 'A desktop processor pulled apart in 3D: its lid, compute dies, and socket separated',
    description: 'Look inside the machines we use every day, in 3D, right in the browser. Take apart hardware layer by layer, or watch a tiny language model predict the next word.',
    detail: 'Hardware and a language model, taken apart in 3D.',
    tools: 'TypeScript · JavaScript · Python',
    demo: 'https://visualiz3r.vercel.app/',
  },
  {
    slug: 'fight-caves', repo: 'fight-caves-rl', title: 'Fight Caves RL',
    category: 'Reinforcement learning', badge: '',
    image: 'fight-caves.png', alt: 'The Fight Caves simulator and its Old School RuneScape game interface',
    description: 'Training an agent to clear all 63 waves of the Old School RuneScape Fight Caves. A deterministic C simulator, PPO training with PufferLib, and a playable 3D viewer.',
    detail: 'Learning to complete the Fight Caves from scratch.',
    tools: 'C · Python · PPO · PufferLib · Raylib',
  },
  {
    slug: 'runec', repo: 'RuneC', title: 'RuneC',
    category: 'Game engines', badge: '',
    image: 'runec.png', alt: 'Varrock rendered in the RuneC desktop game viewer',
    description: 'An Old School RuneScape-style world implemented in C. A modular, deterministic simulation powers both a playable Raylib client and fast headless environments.',
    detail: 'A RuneScape-inspired world to explore and build on.',
    tools: 'C · Raylib · Python · CMake',
  },
  {
    slug: 'rs-gym', repo: 'rs-gym', title: 'rs-gym',
    category: 'Reinforcement learning', badge: '',
    image: 'rs-gym.webp', alt: 'A small Old School RuneScape-style island with a village, farm, quarry, and pier, seen from above',
    description: 'A miniature Old School RuneScape for reinforcement learning. One island, 15 skills, and a boss: small enough for agents to master, deep enough to be a challenge.',
    detail: 'A whole RuneScape-style game, on one small island.',
    tools: 'C · Python · PufferLib · Raylib',
  },
  {
    slug: 'terminal4dummies', repo: 'terminal4dummies', title: 'terminal4dummies',
    category: 'Education', badge: '',
    image: 'terminal4dummies.webp', alt: 'A terminal4dummies lesson on tests and loops beside a live terminal running if and for commands',
    description: 'Learn the terminal by using one, right in the browser. Step-by-step lessons sit beside a simulated Linux shell, so every command is safe to try.',
    detail: 'A friendly way to learn the command line.',
    tools: 'TypeScript · React · Vite · xterm.js',
    demo: 'https://terminal4dummies.vercel.app/',
  },
  {
    slug: 'byte-world', repo: 'byte_world_ai', title: 'Byte World',
    category: 'Games', badge: '',
    image: 'byte-world.png', alt: 'Byte World terminal-style fantasy role-playing game',
    description: 'A terminal-style fantasy RPG with strategic combat, character progression, and story-driven boss encounters. The same Python engine runs in the terminal and the browser.',
    detail: 'A fantasy RPG, from the terminal to the browser.',
    tools: 'Python · Pyodide · JavaScript',
    demo: 'https://jordanbailey00.github.io/byte_world_ai/',
  },
];

// Photos for the homepage's Photos tab, which appears once this list has any.
// Put each image in public/photos/: { file: 'name.jpg', alt: 'What it shows', width: 1600, height: 1200, caption: 'Optional' }.
export const photos = [];

export const books = [
  {
    title: 'Operating Systems: Three Easy Pieces',
    author: 'Remzi H. Arpaci-Dusseau & Andrea C. Arpaci-Dusseau',
    cover: 'operating-systems-three-easy-pieces.webp', width: 414, height: 648,
  },
  {
    title: 'The Evolution of Civilizations',
    author: 'Carroll Quigley',
    cover: 'evolution-of-civilizations.webp', width: 535, height: 800,
  },
  {
    title: 'The Mythical Man-Month',
    author: 'Frederick P. Brooks Jr.',
    cover: 'mythical-man-month.webp', width: 160, height: 238,
  },
  {
    title: 'Build a Large Language Model (From Scratch)',
    author: 'Sebastian Raschka',
    cover: 'build-a-large-language-model.webp', width: 360, height: 451,
  },
  {
    title: 'Reinforcement Learning from Human Feedback',
    author: 'Nathan Lambert',
    cover: 'reinforcement-learning-from-human-feedback.webp', width: 500, height: 800,
  },
  {
    title: 'Information Theory, Inference, and Learning Algorithms',
    author: 'David J. C. MacKay',
    cover: 'information-theory-inference-learning.webp', width: 134, height: 176,
  },
];

export const software = [
  {
    title: 'PufferLib', href: 'https://puffer.ai/',
    description: 'Fast reinforcement learning tools and environments.',
  },
  {
    title: 'FFmpeg', href: 'https://ffmpeg.org/',
    description: 'A toolkit for recording, converting, and streaming audio and video.',
  },
  {
    title: 'Obsidian', href: 'https://obsidian.md/',
    description: 'Local Markdown notes, connected through links.',
  },
  {
    title: 'nanochat', href: 'https://github.com/karpathy/nanochat',
    description: 'An end-to-end codebase for training and chatting with language models.',
  },
  {
    title: 'Void RSPS', href: 'https://github.com/GregHib/void',
    description: 'A lightweight, open-source 2011 RuneScape multiplayer server.',
  },
  {
    title: 'CUDA', href: 'https://developer.nvidia.com/cuda',
    description: 'GPU programming and parallel computing on NVIDIA hardware.',
  },
];
