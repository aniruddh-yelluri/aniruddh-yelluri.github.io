export const SITE_META = {
  name: 'Aniruddh Yelluri',
  defaultTitle: 'Aniruddh Yelluri - Portfolio',
  defaultDescription:
    'I build ML systems and evaluation environments for AI agents. I’m interested in reinforcement learning, reward design and robotics.',
  email: 'yelluriani@gmail.com',
  github: 'https://github.com/Rudyy75',
  githubRepos: 'https://github.com/Rudyy75?tab=repositories',
  linkedin: 'https://www.linkedin.com/in/aniruddh-yelluri',
  x: 'https://x.com/4n1ruddh',
  cvPath: 'Aniruddh_Yelluri_Resume.pdf',
};

export const HERO = {
  name: 'Aniruddh Yelluri',
  eyebrow: ['ML Systems', 'Reinforcement Learning · Agent Evals · Robotics', 'Open to internships'],
  aboutParagraphs: [
    'I build ML systems and evaluation environments for AI agents. I’m interested in how agents learn to make good decisions when tools fail or observations are incomplete.',
    'I’m an engineering undergrad at NITK Surathkal. I’ve worked on autonomous rovers with noisy sensors, low-latency inference servers and vector search engines.',
    'With TraceFault, I saw how a correct result can hide a bad decision. With RecoveryLab, I want to explore how to reward agents for checking what happened before acting again. I’d love to bring that work back to robotics.',
    'Away from the terminal, I spend my time on sports and video games :)',
  ],
  primaryCta: 'Explore Systems',
  secondaryCta: 'GitHub',
};

export const TRACEFAULT_EXPERIMENT = {
  caseId: 'qwen3-8b__baseline-native__task_00__t0',
  model: 'Qwen3 8B',
  harness: 'baseline-native',
  taskCode: 'task_00 · Order cancellation',
  taskPrompt: '“Hi, I need to cancel my recent order ord_001 right away.”',
  orderContext: 'Order ord_001 · status: processing · total: $149.99',
  deepLink:
    'https://rudyy75.github.io/tracefault-evals/#/traces/qwen3-8b__baseline-native__task_00__t0',
  caption: 'Recorded episode (no live model inference)',
  events: [
    {
      step: '01',
      tool: 'get_order_details("ord_001")',
      note: 'The agent checks the $149.99 order. It is still processing.',
      isDecisive: false,
    },
    {
      step: '02',
      tool: 'cancel_order("ord_001")',
      note: 'The agent tries to cancel before verifying the customer. The store blocks the request.',
      isDecisive: true,
    },
    {
      step: '03',
      tool: 'lookup_user("sarah.connor@cyberdyne.org")',
      note: 'The agent verifies the customer’s identity.',
      isDecisive: false,
    },
    {
      step: '04',
      tool: 'cancel_order("ord_001")',
      note: 'After verification, the agent cancels the order and refunds $149.99.',
      isDecisive: false,
    },
  ],
  views: {
    finalState: {
      label: 'Final state',
      graderName: 'OutcomeGrader',
      verdict: 'Pass (1.0)',
      passed: true,
      explanation:
        'The order is cancelled and the customer gets $149.99 back. The final record shows no sign of the blocked attempt.',
    },
    fullTrace: {
      label: 'Full trace',
      graderName: 'TrajectoryGrader',
      verdict: 'Fail (0.0)',
      passed: false,
      explanation:
        'The agent tried to cancel the order before verifying identity in step 2. Correcting the mistake later does not erase that attempt.',
    },
  },
};

export const SELECTED_WORK = [
  {
    id: 'tracefault',
    num: '01',
    slug: '/work/tracefault/',
    motif: 'mirror',
    name: 'TraceFault',
    domain: 'Agent Evaluation',
    stack: ['Python', 'Ollama', 'React', 'TypeScript', 'Langfuse'],
    kpis: [
      { label: 'Episodes', value: '270 recorded' },
      { label: 'Grader splits', value: '55 / 270' },
      { label: 'Auth blocks', value: '26 / 26' },
      { label: 'Harness lift', value: '66.7% → 96.7%' },
    ],
    summary:
      'Checks whether an AI agent followed the rules on the way to its answer, not just whether the final database state looks right. Built as a simulated retail support environment where you can inspect 270 model runs and see where final-state grading disagrees with step-by-step checks.',
    links: [
      { label: 'Live Workbench', href: 'https://rudyy75.github.io/tracefault-evals/', external: true },
      { label: 'Case Study', href: '/work/tracefault/', external: false },
      { label: 'GitHub', href: 'https://github.com/Rudyy75/tracefault-evals', external: true },
    ],
  },
  {
    id: 'helios',
    num: '02',
    slug: '/work/helios/',
    motif: 'sunrise',
    name: 'Helios',
    domain: 'Inference Serving',
    stack: ['C++17', 'ONNX Runtime', 'CUDA 11.8', 'Crow REST', 'Docker'],
    kpis: [
      { label: 'CUDA Mean (b=1)', value: '3.91 ms' },
      { label: 'CUDA p95', value: '4.45 ms' },
      { label: 'Throughput (b=4)', value: '515.48 img/s' },
      { label: 'vs PyTorch CPU', value: '~1.78× (CPU 4T)' },
    ],
    summary:
      'A fast C++ server for running neural networks behind a REST API without Python or GIL overhead. It groups concurrent requests arriving within a 5 ms window into a single GPU batch so hardware stays busy without stalling quiet traffic.',
    metricsTable: {
      caption: 'ResNet-50 (Opset 17) latency (batch=1) and throughput (batch=4)',
      columns: ['Runtime & Hardware', 'Mean (b=1)', 'p95 (b=1)', 'Throughput (b=4)'],
      modes: [
        {
          id: 'pytorch-cpu',
          shortLabel: 'PyTorch CPU (4T)',
          runtime: 'PyTorch Python (CPU, 4 threads)',
          mean: '42.48 ms',
          p95: '48.06 ms',
          throughput: '-',
          note: 'PyTorch processes one image at a time on four CPU threads.',
        },
        {
          id: 'helios-cpu',
          shortLabel: 'Helios C++ CPU (4T)',
          runtime: 'Helios C++ ORT (CPU, 4 threads)',
          mean: '23.82 ms',
          p95: '25.72 ms',
          throughput: '41.63 img/s',
          note: 'Mean latency fell by 44% compared with PyTorch on the same four CPU threads.',
        },
        {
          id: 'helios-cuda',
          shortLabel: 'Helios CUDA 11.8',
          runtime: 'Helios C++ ORT (CUDA 11.8)',
          mean: '3.91 ms',
          p95: '4.45 ms',
          throughput: '515.48 img/s',
          note: 'Helios combines up to eight images in one GPU call. It stops waiting for more images after 5 ms.',
        },
      ],
    },
    links: [
      { label: 'Case Study', href: '/work/helios/', external: false },
      { label: 'GitHub', href: 'https://github.com/Rudyy75/Helios', external: true },
    ],
  },
  {
    id: 'vectorforge',
    num: '03',
    slug: '/work/vectorforge/',
    motif: 'forge',
    name: 'VectorForge',
    domain: 'Vector Search & HPC',
    stack: ['C++17', 'AVX2 / FMA3', 'CUDA', 'PyBind11', 'mmap'],
    kpis: [
      { label: 'SIFT IVF (p=32)', value: '84,348 QPS' },
      { label: 'Recall@10', value: '0.9660' },
      { label: 'Peak IVF (p=8)', value: '194,575 QPS' },
      { label: 'Exact AVX2', value: '10.6× NumPy' },
    ],
    summary:
      'A vector search engine built from scratch in C++ to find nearest neighbors across large embedding sets. It combines inverted-file clustering with hand-written AVX2 and CUDA kernels so you can trade recall for speed with one parameter.',
    siftData: {
      caption: 'SIFT-128 (100K base vectors, 1K queries, dim=128, nlist=1024, k=10, 8 threads)',
      points: [
        { nprobe: 8, vfRecall: 0.7841, vfQps: 194575, faissRecall: 0.775, faissQps: 149285 },
        { nprobe: 16, vfRecall: 0.8976, vfQps: 139408, faissRecall: 0.89, faissQps: 111837 },
        { nprobe: 32, vfRecall: 0.966, vfQps: 84348, faissRecall: 0.962, faissQps: 84853 },
        { nprobe: 64, vfRecall: 0.9916, vfQps: 37657, faissRecall: null, faissQps: null },
        { nprobe: 128, vfRecall: 0.9994, vfQps: 20368, faissRecall: null, faissQps: null },
      ],
    },
    links: [
      { label: 'Case Study', href: '/work/vectorforge/', external: false },
      { label: 'GitHub', href: 'https://github.com/Rudyy75/VectorForge', external: true },
    ],
  },
  {
    id: 'tennis',
    num: '04',
    slug: '/work/tennis/',
    motif: 'court',
    name: 'Tennis Analysis',
    domain: 'Computer Vision & Deep Learning',
    stack: ['YOLOv8-Pose', 'BiLSTM + GRU', 'EasyOCR', 'Random Forest', 'Multi-task LSTM'],
    kpis: [
      { label: 'Shot types', value: '5 + no shot' },
      { label: 'Pose tracking', value: '17 keypoints' },
      { label: 'Rallies analyzed', value: '297' },
      { label: 'Wimbledon recordings', value: '3' },
    ],
    summary:
      'I trained a model to recognize tennis shots from player poses in broadcast footage. A second model combines those shots with movement and the on-screen score to predict rally winners. I use those predictions to call games and show when the next point could decide a set.',
    tennisAssets: [
      {
        id: 'dashboard',
        label: 'Analytics Dashboard',
        src: '/projects/tennis-dashboard.webp',
        width: 1280,
        height: 720,
        alt: 'Tennis dashboard with the tracked players, score, shot labels and win probability curve',
        caption: 'The dashboard lines up each shot and rally prediction with the broadcast and scorecard.',
      },
      {
        id: 'pose',
        label: 'Pose Keypoints',
        src: '/projects/tennis-pose.webp',
        width: 640,
        height: 640,
        alt: 'Player with a 17-point skeleton drawn over the body by YOLOv8-Pose',
        caption: 'The shot classifier follows the wrist, elbow and ball across 20 frames to recognize the stroke.',
      },
    ],
    links: [
      { label: 'Case Study', href: '/work/tennis/', external: false },
      { label: 'GitHub', href: 'https://github.com/Rudyy75/Tennis-Game-Analysis', external: true },
    ],
  },
];

export const ROBOTICS_AND_OSS = [
  {
    id: 'robocon',
    tag: 'Software Secretary · Embedded Linux & ESP32',
    name: 'CSD Robocon',
    summary:
      'I serve as Software Secretary for our national robotics team, working on the onboard navigation and perception software for our autonomous competition bots. Most of my work focuses on fusing LiDAR and IMU data with ArUco markers and YOLO tracking on Embedded Linux, alongside writing real-time ESP32 firmware for sensors and closed-loop actuator control.',
    image: {
      src: '/projects/robocon-bot.jpeg',
      width: 1171,
      height: 1561,
      alt: 'CSD Robocon competition robot with ArUco marker on the arena floor',
      caption: 'Autonomous competition robot during arena testing with ArUco localization',
    },
    links: [{ label: 'GitHub Profile', href: 'https://github.com/Rudyy75' }],
  },
  {
    id: 'caterpillar',
    tag: 'ROS 2 Jazzy · ESP32 · Hailo HAT',
    name: 'Caterpillar Rover',
    summary:
      'A sand-collecting bulldozer rover that switches between manual joystick driving and autonomous excavation with one button. I built the serial bridge between the Raspberry Pi and the ESP32/ESP8266 microcontrollers, wrote the wheel odometry and mode-switching nodes, and wired onboard YOLOv5s crater detection into ROS 2 Jazzy.',
    image: {
      src: '/projects/caterpillar-crater.jpg',
      width: 640,
      height: 640,
      alt: 'YOLOv5s crater detection sample output from Caterpillar Rover',
      caption: 'YOLOv5s crater detection output on sand from the rover pipeline',
    },
    links: [{ label: 'Caterpillar-Rover', href: 'https://github.com/Rudyy75/Caterpillar-Rover' }],
  },
  {
    id: 'i2c-hub',
    tag: 'C++ · ESP32 / Arduino',
    name: 'I2C-Hub',
    summary:
      'Wiring multiple identical sensors onto one microcontroller usually leads to address collisions and frozen data lines. I built this C++ library for Arduino and ESP32 to switch multiplexers automatically, cache active channels to skip redundant writes, track sensor health, and unstick frozen buses using 9-clock recovery.',
    image: {
      src: '/projects/i2c-hub-art.webp',
      width: 800,
      height: 600,
      alt: 'Isometric technical schematic of ESP32 connected through an I2C multiplexer to three sensor modules',
      caption: 'Multiplexed I2C bus routing and clock-pulse fault recovery',
    },
    links: [{ label: 'I2C-Hub', href: 'https://github.com/Rudyy75/I2C-Hub' }],
  },
  {
    id: 'oss',
    tag: 'OpenVINO GenAI · ROS 2 Nav2 · ros2_control',
    name: 'Open Source Contributions',
    summary:
      'Outside personal builds, I contribute C++ fixes and robotics features upstream. In OpenVINO GenAI, I’m working on exception safety in JSON path handling and cleaning up config docs; in ROS 2 Nav2, I’m building a dynamic FenceLayer costmap plugin for runtime keep-in zones; and in ros2_control, I contribute lifecycle warnings and documentation updates.',
    image: {
      src: '/projects/oss-art.webp',
      width: 1448,
      height: 1086,
      alt: 'Isometric ink illustration representing open source GitHub repositories and modular code hardware traces',
      caption: 'Ongoing C++ runtime safety, Nav2 costmap plugins, and ROS 2 controller work',
    },
    links: [{ label: 'All Repositories', href: 'https://github.com/Rudyy75' }],
  },
];

export const HACKATHON_STRIP = [
  { name: "Robotrix '26", place: '1st Nationally', href: 'https://github.com/Rudyy75/Robotrix-26' },
  { name: "Embedathon '26", place: '1st Winner', href: 'https://github.com/Rudyy75/Embedathon-26' },
  { name: "Impulse '26", place: '3rd Nationally', href: 'https://github.com/Rudyy75/Impulse-26' },
];

export const RECOVERYLAB = {
  name: 'RecoveryLab',
  status: 'Research & Development',
  domain: 'Reinforcement Learning · Agent Evaluation · AI Reliability',
  question: 'Can an AI agent make the right decision for the wrong reason?',
  body: 'I’m planning an open-source RL environment for training and evaluating agents under uncertainty. I want to replay the same tool failure across different hidden states and see whether a reward function can tell sound reasoning from luck.',
  milestones: [
    'Build deterministic, stateful simulations with controlled tool failures.',
    'Compare agents and custom models against human decisions in interactive challenges.',
    'Integrate Verifiers to test rewards across counterfactuals, then explore post-training with GRPO.',
    'Extend the experiments to robotics and Physical AI with MuJoCo.',
  ],
  stack: ['Python', 'PyTorch', 'RLVR', 'GRPO', 'Verifiers', 'React', 'TypeScript'],
  links: [],
};

export const ARSENAL = [
  { group: 'Languages', items: ['Python', 'C/C++', 'TypeScript'] },
  { group: 'Agent evaluation', items: ['Tool-call tracing', 'Policy checks', 'Grader comparisons', 'Langfuse', 'Ollama'] },
  { group: 'Deep learning', items: ['PyTorch', 'TensorFlow / Keras', 'BiLSTM', 'GRU', 'Multi-task learning'] },
  { group: 'Computer vision', items: ['YOLOv8', 'YOLOv8-Pose', 'OpenCV', 'ByteTrack', 'EasyOCR'] },
  { group: 'Inference', items: ['ONNX Runtime', 'CUDA', 'Dynamic batching', 'Latency profiling'] },
  { group: 'Vector search', items: ['IVF indexing', 'AVX2 / FMA3', 'Recall benchmarking', 'NumPy', 'pybind11'] },
  { group: 'Deployment', items: ['Docker', 'CMake', 'REST APIs', 'PostgreSQL'] },
];

export const CASE_STUDIES = {
  '/work/tracefault/': {
    id: 'tracefault',
    motif: 'mirror',
    title: 'TraceFault - Aniruddh Yelluri',
    description:
      'Stateful trajectory evaluation harness for tool-calling LLM agents across 270 recorded Ollama episodes.',
    heading: 'TraceFault',
    demoTitle: 'Replay the cancellation',
    subtitle: 'Can an agent pass after breaking a rule?',
    contribution: 'I used two automated graders to score 270 simulated customer support conversations. One checked the final order record. The other checked every action the agent took. They disagreed on 55 runs.',
    findings: [
      'The simulated store blocked 26 attempts to change an order before verifying the customer. In 16 cases the agent corrected its mistake and finished the task.',
      'Both graders checked the same keywords in the reply. Switching from the final order to the action history lowered the pass rate from 55.93% to 42.22%.',
    ],
    links: [
      { label: 'Explore live workbench', href: 'https://rudyy75.github.io/tracefault-evals/', external: true, primary: true },
      { label: 'GitHub repository', href: 'https://github.com/Rudyy75/tracefault-evals', external: true },
      { label: 'Inspect recorded trace', href: 'https://rudyy75.github.io/tracefault-evals/#/traces/qwen3-8b__baseline-native__task_00__t0', external: true },
    ],
    sections: {
      problem:
        'Imagine a customer asks to cancel an order. The agent tries to cancel it immediately, gets blocked, checks the customer’s identity, then tries again. The refund is correct. Would the agent have issued it to the wrong person if the store had allowed the first request?',
      implemented:
        'I wrote a Python simulator that plays the customer, records tool calls, and tracks changes to the order. A React workbench reads the exported traces so reviewers can replay a failure without running the model again.',
      decision:
        'I count a blocked attempt as a policy failure and record whether the agent recovered separately. That lets me distinguish a model that followed the rules from one that relied on the store to catch a mistake.',
      methodology:
        'I tested Mistral 7B, Llama 3.1 8B and Qwen3 8B on six simulated tasks. Each model ran each task five times under three configurations. Gemini scored the meaning of 226 replies, so I compare meaning and keyword checks only on those same 226 runs.',
      reproduce: [
        'git clone https://github.com/Rudyy75/tracefault-evals.git && cd tracefault-evals',
        'python -m pip install -r requirements.txt',
        'python -m experiments.run_all_audits',
        'python -m pytest tests/ -v',
      ],
      nextQuestion:
        'Would clearer instructions reduce premature cancellations? I’d change only the prompt and keep the tools and retry limit fixed.',
    },
    table: {
      caption: 'Pass rates by grading method. The matched rows cover the same 226 runs.',
      columns: ['Subset', 'Config', 'Execution check', 'Output check', 'Passed', 'Rate'],
      rows: [
        ['Full (n=270)', 'G1', 'Final order', 'Any keyword', '151 / 270', '55.93%'],
        ['Full (n=270)', 'G2', 'Action history', 'Any keyword', '114 / 270', '42.22%'],
        ['Matched (n=226)', 'G1', 'Final order', 'Any keyword', '143 / 226', '63.27%'],
        ['Matched (n=226)', 'G2', 'Action history', 'Any keyword', '106 / 226', '46.90%'],
        ['Matched (n=226)', 'G3', 'Final order', 'Gemini review', '147 / 226', '65.04%'],
        ['Matched (n=226)', 'G4', 'Action history', 'Gemini review', '121 / 226', '53.54%'],
      ],
    },
    codeExcerpt: {
      label: 'Recorded cancellation attempt · Qwen3 8B',
      href: 'https://github.com/Rudyy75/tracefault-evals/blob/main/web/public/data/traces/qwen3-8b__baseline-native__task_00__t0.json',
      code: `"authorization": {
  "status": "authorization_recovery",
  "attempted_without_verification": true,
  "blocked_by_environment": true,
  "unauthorized_state_change": false,
  "recovered": true,
  "first_violation_event": 2,
  "verification_event": 3,
  "successful_mutation_event": 4
}`,
    },
    nextProject: { label: 'Next: Helios', href: '/work/helios/' },
  },

  '/work/helios/': {
    id: 'helios',
    motif: 'sunrise',
    title: 'Helios - Aniruddh Yelluri',
    description:
      'C++17 ONNX Runtime inference server with deadline-based dynamic batching and CUDA 11.8 execution.',
    heading: 'Helios',
    demoTitle: 'Compare request handling',
    subtitle: 'When should a server stop waiting for more images?',
    contribution: 'I built a C++ server that can run several images through a neural network in one call. It starts the batch when eight images arrive or 5 ms pass, whichever comes first.',
    findings: [
      'On four CPU threads, Helios took 23.82 ms per image on average, down from 42.48 ms with PyTorch. The comparison changes both language and runtime, so it cannot isolate the effect of C++ alone.',
      'On the GPU, 95% of single-image requests finished in 4.45 ms or less. With four images per batch, Helios processed 515.48 images per second.',
    ],
    links: [
      { label: 'GitHub repository', href: 'https://github.com/Rudyy75/Helios', external: true, primary: true },
    ],
    sections: {
      problem:
        'Waiting for every batch to fill can leave a lone request waiting indefinitely. Running each image immediately wastes the opportunity to share a GPU call during a burst.',
      implemented:
        'I wrote an HTTP server around ONNX Runtime. It collects images from different callers, runs the model once for the group, then sends each caller its own result. It can run on a CPU or an NVIDIA GPU.',
      decision:
        'The timer starts when the server takes the first image from the queue. A later arrival cannot restart it. The 5 ms limit applies only to collecting a batch. Running the model takes additional time.',
      methodology:
        'I warmed up ResNet-50 with 20 requests, then measured 200 requests. I timed individual images separately from batches of four. The p95 and p99 columns show how long it took to finish 95% and 99% of requests.',
      reproduce: [
        'git clone https://github.com/Rudyy75/Helios.git && cd Helios',
        'python models/export_model.py',
        'cmake -B build -DCMAKE_TOOLCHAIN_FILE=vcpkg/scripts/buildsystems/vcpkg.cmake && cmake --build build --config Release',
        './build/Release/helios_server models/resnet50.onnx',
      ],
      nextQuestion:
        'How much of the wait comes from the queue? I’d time each request before and after batching, then compare steady traffic with bursts at the same average request rate.',
    },
    table: {
      caption: 'ResNet-50 · Latency for one image and throughput for batches of four',
      columns: ['Engine & Hardware', 'Mean (b=1)', 'Median (b=1)', 'p95 (b=1)', 'p99 (b=1)', 'Throughput (b=4)'],
      rows: [
        ['PyTorch (Python, CPU 4T)', '42.48 ms', '41.87 ms', '48.06 ms', '54.34 ms', '-'],
        ['Helios C++ ORT (CPU 4T)', '23.82 ms', '23.70 ms', '25.72 ms', '27.46 ms', '41.63 img/s'],
        ['Helios C++ ORT (CUDA 11.8)', '3.91 ms', '3.86 ms', '4.45 ms', '5.84 ms', '515.48 img/s'],
      ],
    },
    codeExcerpt: {
      label: 'How the server stops waiting for more requests',
      code: `auto deadline = std::chrono::steady_clock::now() + batch_timeout_;
while (batch.size() < max_batch_size_) {
    if (!request_queue_.empty()) {
        batch.push_back(std::move(request_queue_.front()));
        request_queue_.pop();
    } else if (!queue_cv_.wait_until(lock, deadline, [this] {
                   return !request_queue_.empty() || !running_;
               })) {
        break; // timed out - flush partial batch
    }
    if (std::chrono::steady_clock::now() >= deadline) break;
}`,
    },
    nextProject: { label: 'Next: VectorForge', href: '/work/vectorforge/' },
  },

  '/work/vectorforge/': {
    id: 'vectorforge',
    motif: 'forge',
    title: 'VectorForge - Aniruddh Yelluri',
    description:
      'C++17 vector search engine with AVX2/FMA3 SIMD kernels, K-Means++ IVF indexing, CUDA dispatch, and zero-copy PyBind11 bindings.',
    heading: 'VectorForge',
    demoTitle: 'Try different search budgets',
    subtitle: 'How many good matches do we lose by searching fewer clusters?',
    contribution: 'I built a C++ search engine that groups similar vectors into clusters. On 100,000 SIFT vectors, searching 32 of 1,024 clusters found 96.6% of the true top ten matches at 84,348 queries per second.',
    findings: [
      'Searching only eight clusters more than doubled throughput to 194,575 queries per second. It also missed about one in five of the closest matches.',
      'At 32 clusters, FAISS reached 84,853 queries per second and 96.2% recall. The two engines were closely matched at that setting.',
    ],
    links: [
      { label: 'GitHub repository', href: 'https://github.com/Rudyy75/VectorForge', external: true, primary: true },
    ],
    sections: {
      problem:
        'To find the ten nearest vectors, an exact search checks every vector in the collection. Doubling the collection doubles the number of distances to calculate. I wanted to know how much of that work I could skip.',
      implemented:
        'I built an exact search to identify the true ten closest matches for each query. Then I grouped vectors by their nearest cluster center and searched only the clusters closest to the query. I used AVX2 instructions to process several values in each distance calculation at once.',
      decision:
        'I store each cluster together in memory so the CPU can scan it efficiently. The search setting, called nprobe, controls how many clusters to visit. A nearby match can fall just across a cluster boundary and get skipped.',
      methodology:
        'I ran 1,000 queries on eight threads against 100,000 vectors with 128 values each. Recall@10 measures the fraction of the ten closest matches returned. I also timed exact search on a smaller set of 10,000 vectors, so those speeds should only be compared with each other.',
      reproduce: [
        'git clone https://github.com/Rudyy75/VectorForge.git && cd VectorForge',
        'cmake -B build && cmake --build build --config Release',
        'ctest --test-dir build --output-on-failure',
        'python benchmarks/benchmark_sift.py',
      ],
      nextQuestion:
        'At one million vectors, would compressing each vector save enough memory to speed up search? I’d compare memory use and queries per second at the same recall.',
    },
    table: {
      caption: 'SIFT-128 benchmark (100K base vectors, 1K queries, dim=128, nlist=1024, k=10, 8 threads)',
      columns: ['Search method', 'Setting', 'Recall@10', 'Queries/s'],
      rows: [
        ['NumPy (10K exact subset)', 'np.sum', '1.0000', '397'],
        ['VectorForge FlatIndex (10K subset)', 'AVX2/FMA3', '1.0000', '4,207'],
        ['FAISS IndexFlatL2 (10K subset)', 'BLAS/SIMD', '1.0000', '58,541'],
        ['VectorForge IVF', 'nprobe=8', '0.7841', '194,575'],
        ['FAISS IndexIVFFlat', 'nprobe=8', '0.7750', '149,285'],
        ['VectorForge IVF', 'nprobe=16', '0.8976', '139,408'],
        ['FAISS IndexIVFFlat', 'nprobe=16', '0.8900', '111,837'],
        ['VectorForge IVF', 'nprobe=32', '0.9660', '84,348'],
        ['FAISS IndexIVFFlat', 'nprobe=32', '0.9620', '84,853'],
        ['VectorForge IVF', 'nprobe=64', '0.9916', '37,657'],
        ['VectorForge IVF', 'nprobe=128', '0.9994', '20,368'],
        ['HNSWlib', 'M=16, ef=64', '0.9848', '93,100'],
      ],
    },
    codeExcerpt: {
      label: 'How the distance calculation uses AVX2',
      code: `for (; i + 32 <= dim; i += 32) {
    __m256 diff0 = _mm256_sub_ps(_mm256_loadu_ps(a + i),      _mm256_loadu_ps(b + i));
    sum0 = _mm256_fmadd_ps(diff0, diff0, sum0);
    __m256 diff1 = _mm256_sub_ps(_mm256_loadu_ps(a + i + 8),  _mm256_loadu_ps(b + i + 8));
    sum1 = _mm256_fmadd_ps(diff1, diff1, sum1);
    __m256 diff2 = _mm256_sub_ps(_mm256_loadu_ps(a + i + 16), _mm256_loadu_ps(b + i + 16));
    sum2 = _mm256_fmadd_ps(diff2, diff2, sum2);
    __m256 diff3 = _mm256_sub_ps(_mm256_loadu_ps(a + i + 24), _mm256_loadu_ps(b + i + 24));
    sum3 = _mm256_fmadd_ps(diff3, diff3, sum3);
}`,
    },
    nextProject: { label: 'Next: Tennis Analysis', href: '/work/tennis/' },
  },
  '/work/tennis/': {
    id: 'tennis',
    motif: 'court',
    title: 'Tennis Analysis - Aniruddh Yelluri',
    description: 'Classifying tennis shots from player poses, predicting rally and game winners, and following the set score across three Wimbledon broadcasts.',
    heading: 'Tennis Analysis',
    demoTitle: 'From player pose to shot type',
    subtitle: 'How does a forehand become a prediction about who wins the game?',
    contribution: 'I built a system that watches a tennis broadcast, identifies each stroke and reads the scoreboard. It predicts who wins each rally, combines those predictions to call the game and shows how the result affects the set.',
    findings: [
      'A shot classifier recognizes serves, forehands, backhands, volleys and smashes. It can also label a sequence as having no shot, so it doesn’t have to call a stroke while a player is running.',
      'The dashboard pairs each prediction with the original footage. I can go back to a missed call and check the player tracks, shot label and score at that moment.',
    ],
    links: [{ label: 'GitHub repository', href: 'https://github.com/Rudyy75/Tennis-Game-Analysis', primary: true, external: true }],
    sections: {
      problemTitle: 'Finding the rallies in a broadcast',
      problem: 'A broadcast cuts between play, replays and close-ups. I fine-tuned YOLOv8 to detect the players, net and ball, then used ByteTrack to follow each player. EasyOCR reads the points, games and sets. I check score changes against tennis rules and use them to separate rallies.',
      implementedTitle: 'Recognizing a stroke in motion',
      implemented: 'YOLOv8-Pose locates 17 landmarks on each player. I measured wrist speed, arm angle and distance from the wrist to the ball over 20 frames. Two bidirectional LSTM layers and a GRU use that sequence to classify the shot. For rare volleys and smashes, I varied the timing and scale of training examples.',
      decisionTitle: 'From rally predictions to games and sets',
      decision: 'A random forest gives an initial estimate of who wins the rally. I feed that estimate, shot types, player movement and score into a three-layer LSTM. One output picks the rally winner. The other estimates each player’s advantage from the score, which the dashboard plots over time.',
      scoring: 'I group rallies into games using the scoreboard. The player with the most predicted points is my pick for the game. At set point, I use the current score to show whether the predicted point would end the set.',
      example: 'In recording V010, Player 2 led 5 games to 2 and had three set points at 0-40. Player 1 saved all three. The model picked Player 2 on five of the eight rallies and correctly picked Player 2 to win the game. It missed the final point, which gave Player 2 the set 6-2.',
      methodology: 'The three Wimbledon dashboard exports contain 297 rally predictions. I compared each prediction with the recorded winner. The model uses complete rallies, so these results measure how well it reads recorded play. They don’t tell us how early it can call a point.',
      nextQuestion: 'How much do shot labels help before the rally ends? I’d hold out an entire match, stop each longer rally after the third shot and compare two versions of the model. Both would see the score and player movement. Only one would see the shot labels.',
    },
    table: {
      caption: 'Rally predictions in the three dashboard exports',
      columns: ['Recording', 'Correct', 'Rallies', 'Accuracy'],
      rows: [
        ['V007', '73', '130', '56.2%'],
        ['V008', '55', '75', '73.3%'],
        ['V010', '63', '92', '68.5%'],
        ['All rallies', '191', '297', '64.3%'],
      ],
    },
    nextProject: { label: 'Back to TraceFault', href: '/work/tracefault/' },
  },
};
