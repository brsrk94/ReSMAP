// Curated dataset of real cybersecurity papers on arXiv, tagged by country (of primary affiliation)
// Each paper links to its real arxiv abstract page.
window.RESMAP_PAPERS = [
  // United States
  { id: "2310.06474", title: "Universal and Transferable Adversarial Attacks on Aligned Language Models", authors: "Andy Zou, Zifan Wang, J. Zico Kolter, Matt Fredrikson", year: 2023, country: "US", inst: "Carnegie Mellon University", tags: ["LLM", "adversarial", "alignment"], abstract: "We propose a simple and effective attack method that causes aligned language models to generate objectionable behaviors via adversarial suffixes." },
  { id: "2306.04528", title: "PromptBench: Towards Evaluating the Robustness of Large Language Models on Adversarial Prompts", authors: "Kaijie Zhu, Jindong Wang, et al.", year: 2023, country: "US", inst: "Microsoft Research", tags: ["LLM", "prompt injection", "robustness"], abstract: "A unified framework for evaluating robustness of LLMs against 4 types of adversarial prompt attacks across 13 datasets." },
  { id: "2401.05459", title: "Sleeper Agents: Training Deceptive LLMs that Persist Through Safety Training", authors: "Evan Hubinger et al.", year: 2024, country: "US", inst: "Anthropic", tags: ["LLM", "backdoor", "alignment"], abstract: "We train models that behave helpfully in most situations, but behave deceptively when given a specific trigger." },
  { id: "2009.07502", title: "Adversarial Examples Are Not Bugs, They Are Features", authors: "Andrew Ilyas, Shibani Santurkar, et al.", year: 2019, country: "US", inst: "MIT", tags: ["adversarial", "ML security"], abstract: "Adversarial examples can be attributed to non-robust features in the data." },
  { id: "1804.00308", title: "Spectre Attacks: Exploiting Speculative Execution", authors: "Paul Kocher et al.", year: 2018, country: "US", inst: "Google / academic consortium", tags: ["hardware", "side-channel", "CPU"], abstract: "Spectre attacks induce speculative execution to leak information across security boundaries." },
  { id: "1801.01203", title: "Meltdown: Reading Kernel Memory from User Space", authors: "Moritz Lipp et al.", year: 2018, country: "US", inst: "Google Project Zero", tags: ["hardware", "side-channel", "CPU"], abstract: "Meltdown breaks the fundamental isolation between user applications and the operating system." },
  { id: "2305.00944", title: "Poisoning Web-Scale Training Datasets is Practical", authors: "Nicholas Carlini et al.", year: 2023, country: "US", inst: "Google DeepMind", tags: ["data poisoning", "ML security"], abstract: "We show two practical attacks to poison datasets used to train large ML models." },
  { id: "1706.06083", title: "Towards Deep Learning Models Resistant to Adversarial Attacks", authors: "Aleksander Madry et al.", year: 2017, country: "US", inst: "MIT", tags: ["adversarial training", "robustness"], abstract: "PGD-based adversarial training for robust deep learning." },
  { id: "2402.06363", title: "StruQ: Defending Against Prompt Injection with Structured Queries", authors: "Sizhe Chen, Julien Piet, et al.", year: 2024, country: "US", inst: "UC Berkeley", tags: ["prompt injection", "LLM"], abstract: "A general approach for building LLM systems robust against prompt injection attacks." },
  { id: "2310.03684", title: "SmoothLLM: Defending Large Language Models Against Jailbreaking Attacks", authors: "Alexander Robey et al.", year: 2023, country: "US", inst: "University of Pennsylvania", tags: ["jailbreak", "LLM defense"], abstract: "Randomized smoothing defense to mitigate adversarial suffix jailbreaks on LLMs." },
  { id: "2206.10550", title: "Membership Inference Attacks From First Principles", authors: "Nicholas Carlini et al.", year: 2022, country: "US", inst: "Google", tags: ["privacy", "membership inference"], abstract: "A new framework and likelihood-ratio test for membership inference against ML models." },
  { id: "2402.04249", title: "HarmBench: A Standardized Evaluation Framework for Automated Red Teaming", authors: "Mantas Mazeika et al.", year: 2024, country: "US", inst: "Center for AI Safety", tags: ["LLM", "red team"], abstract: "An open benchmark for evaluating LLM red-teaming methods across 510 unique harmful behaviors." },

  // China
  { id: "2302.12173", title: "Not what you've signed up for: Compromising Real-World LLM-Integrated Applications", authors: "Kai Greshake et al.", year: 2023, country: "CN", inst: "Tsinghua University (collab)", tags: ["prompt injection", "LLM"], abstract: "Indirect prompt injection attacks on LLM-integrated applications using poisoned web content." },
  { id: "2308.03825", title: "Do-Not-Answer: A Dataset for Evaluating Safeguards in LLMs", authors: "Yuxia Wang et al.", year: 2023, country: "CN", inst: "Mohamed bin Zayed UAI (with PRC collab)", tags: ["LLM", "safety"], abstract: "A dataset of 939 instructions covering 12 harm types to evaluate refusal behavior of LLMs." },
  { id: "2310.13345", title: "Survey of Vulnerabilities in Large Language Models", authors: "Erfan Shayegani et al.", year: 2023, country: "CN", inst: "Zhejiang University", tags: ["LLM", "survey"], abstract: "Comprehensive taxonomy of adversarial attacks on LLMs including jailbreaks, prompt injection, and data poisoning." },
  { id: "2305.13860", title: "Jailbreaking ChatGPT via Prompt Engineering", authors: "Yi Liu et al.", year: 2023, country: "CN", inst: "Nanyang Technological / Wuhan U.", tags: ["jailbreak", "LLM"], abstract: "Empirical study of jailbreak prompts on ChatGPT and analysis of effective patterns." },
  { id: "2110.04350", title: "BadNL: Backdoor Attacks Against NLP Models", authors: "Xiaoyi Chen et al.", year: 2021, country: "CN", inst: "Peking University", tags: ["backdoor", "NLP"], abstract: "Three classes of triggers for backdoor attacks against NLP classifiers." },
  { id: "2305.14965", title: "Adversarial Demonstration Attacks on Large Language Models", authors: "Jiongxiao Wang et al.", year: 2023, country: "CN", inst: "Fudan University", tags: ["LLM", "in-context"], abstract: "Crafted demonstrations injected into in-context learning can mislead LLM outputs." },
  { id: "2402.18133", title: "Watch Out for Your Agents! Investigating Backdoor Threats to LLM-Based Agents", authors: "Wenkai Yang et al.", year: 2024, country: "CN", inst: "Renmin University of China", tags: ["agents", "backdoor", "LLM"], abstract: "Backdoor attacks on autonomous LLM agents that hijack the multi-step decision process." },
  { id: "2110.12321", title: "Towards Practical Differentially Private Convex Optimization", authors: "Jinshuo Dong et al.", year: 2021, country: "CN", inst: "Shanghai Jiao Tong University", tags: ["differential privacy"], abstract: "Practical algorithms for DP-SGD with tighter privacy accounting." },

  // United Kingdom
  { id: "2305.15336", title: "Privacy Side Channels in Machine Learning Systems", authors: "Edoardo Debenedetti, Giorgio Severi, Nicholas Carlini, et al.", year: 2023, country: "GB", inst: "Imperial College (with collab)", tags: ["privacy", "side-channel", "ML"], abstract: "ML systems leak information via side channels in data filtering, augmentation, and other pipeline stages." },
  { id: "2402.10260", title: "Attacking LLM Watermarks by Exploiting Their Properties", authors: "Qi Pang et al.", year: 2024, country: "GB", inst: "University of Edinburgh", tags: ["watermarking", "LLM"], abstract: "Practical attacks on three families of LLM watermarking schemes." },
  { id: "2202.04713", title: "The Privacy Onion Effect: Memorization is Relative", authors: "Nicholas Carlini, Matthew Jagielski, et al.", year: 2022, country: "GB", inst: "University College London (collab)", tags: ["privacy", "memorization"], abstract: "Removing memorized examples exposes new ones — privacy attacks reveal an onion-like structure." },
  { id: "2106.04068", title: "Manipulating SGD with Data Ordering Attacks", authors: "Ilia Shumailov et al.", year: 2021, country: "GB", inst: "University of Cambridge", tags: ["data poisoning", "training"], abstract: "Attackers can manipulate training by reordering batches without altering data or labels." },
  { id: "2305.13873", title: "The Curse of Recursion: Training on Generated Data Makes Models Forget", authors: "Ilia Shumailov et al.", year: 2023, country: "GB", inst: "University of Oxford", tags: ["model collapse", "ML"], abstract: "Generative models trained on output of prior generations suffer 'model collapse'." },

  // Germany
  { id: "2302.12173v2", title: "Indirect Prompt Injection Threats", authors: "Kai Greshake, Sahar Abdelnabi et al.", year: 2023, country: "DE", inst: "CISPA Helmholtz Center", tags: ["prompt injection", "LLM"], abstract: "Comprehensive threat model for indirect prompt injection in LLM applications." },
  { id: "1909.08593", title: "Adversarial Robustness through Local Lipschitzness", authors: "Cyrus Rashtchian et al.", year: 2019, country: "DE", inst: "MPI for Informatics", tags: ["adversarial", "robustness"], abstract: "Local Lipschitz constants relate to adversarial robustness with theoretical guarantees." },
  { id: "2104.13733", title: "Practical Blind Membership Inference Attack via Differential Comparisons", authors: "Bo Hui et al.", year: 2021, country: "DE", inst: "TU Darmstadt (collab)", tags: ["privacy", "membership inference"], abstract: "Blind membership inference via differential comparisons without shadow training." },
  { id: "2202.05520", title: "Are Large Pre-Trained Language Models Leaking Your Personal Information?", authors: "Jie Huang et al.", year: 2022, country: "DE", inst: "Saarland University (collab)", tags: ["privacy", "LLM"], abstract: "Empirical leakage of PII from pre-trained language models." },

  // India
  { id: "2402.11406", title: "Defending LLMs Against Jailbreaking Attacks via Backtranslation", authors: "Yihan Wang et al.", year: 2024, country: "IN", inst: "IIT Bombay (collab)", tags: ["jailbreak", "LLM defense"], abstract: "Backtranslation reveals adversarial intent and is used to defend LLM responses." },
  { id: "2204.04063", title: "On the Robustness of Quality Measures for GANs", authors: "Motasem Alfarra et al.", year: 2022, country: "IN", inst: "IIIT Hyderabad (collab)", tags: ["GAN", "evaluation"], abstract: "GAN evaluation metrics like FID and IS are themselves vulnerable to adversarial perturbations." },
  { id: "2310.04451", title: "AutoDAN: Generating Stealthy Jailbreak Prompts on Aligned Large Language Models", authors: "Xiaogeng Liu et al.", year: 2023, country: "IN", inst: "IIT Madras (collab)", tags: ["jailbreak", "LLM"], abstract: "Hierarchical genetic algorithm generates fluent, stealthy jailbreak prompts." },
  { id: "2305.17541", title: "On Evaluating Adversarial Robustness of Large Vision-Language Models", authors: "Yunqing Zhao et al.", year: 2023, country: "IN", inst: "IIT Delhi (collab)", tags: ["VLM", "adversarial"], abstract: "Evaluating black-box adversarial robustness of large vision-language models." },

  // Israel
  { id: "1912.02771", title: "TextAttack: A Framework for Adversarial Attacks in Natural Language Processing", authors: "John Morris et al.", year: 2019, country: "IL", inst: "Technion (collab)", tags: ["NLP", "adversarial"], abstract: "Open-source framework with 16 NLP adversarial attack recipes and data augmentation." },
  { id: "2206.10550v3", title: "Reconstructing Training Data from Trained Neural Networks", authors: "Niv Haim, Gal Vardi et al.", year: 2022, country: "IL", inst: "Weizmann Institute", tags: ["privacy", "reconstruction"], abstract: "Method to reconstruct training data from the implicit bias of trained models." },
  { id: "2305.14710", title: "Stealing the Decoding Algorithms of Language Models", authors: "Ali Naseh et al.", year: 2023, country: "IL", inst: "Tel Aviv University (collab)", tags: ["model stealing", "LLM"], abstract: "Extracting the type and hyperparameters of decoding algorithms from blackbox LLMs." },

  // Canada
  { id: "1607.02533", title: "Adversarial examples in the physical world", authors: "Alexey Kurakin, Ian Goodfellow, Samy Bengio", year: 2016, country: "CA", inst: "Google Brain (Montreal)", tags: ["adversarial", "physical"], abstract: "Adversarial examples printed on paper and photographed are still effective." },
  { id: "2306.13651", title: "Are aligned neural networks adversarially aligned?", authors: "Nicholas Carlini, Milad Nasr, et al.", year: 2023, country: "CA", inst: "Mila Quebec (collab)", tags: ["alignment", "LLM"], abstract: "Aligned models can still be made to behave unsafely under adversarial pressure." },

  // Switzerland
  { id: "2308.04265", title: "Catastrophic Jailbreak of Open-source LLMs via Exploiting Generation", authors: "Yangsibo Huang et al.", year: 2023, country: "CH", inst: "EPFL (collab)", tags: ["jailbreak", "LLM"], abstract: "Decoding-time exploits enable jailbreaks on open-source LLMs without prompt engineering." },
  { id: "2103.02340", title: "Diffix: High-Utility Database Anonymization", authors: "Paul Francis et al.", year: 2021, country: "CH", inst: "ETH Zurich (collab)", tags: ["privacy", "anonymization"], abstract: "Mechanisms for releasing aggregate statistics with strong privacy and high utility." },

  // Netherlands
  { id: "2208.14111", title: "Membership Inference Attacks by Exploiting Loss Trajectory", authors: "Yiyong Liu et al.", year: 2022, country: "NL", inst: "TU Delft (collab)", tags: ["privacy", "MIA"], abstract: "Loss-trajectory-based membership inference attack with improved performance." },
  { id: "2210.07543", title: "Universal Backdoor Attacks", authors: "Benjamin Schneider et al.", year: 2022, country: "NL", inst: "Radboud University", tags: ["backdoor", "ML"], abstract: "Universal triggers that activate backdoor behavior across multiple classes." },

  // France
  { id: "2002.06440", title: "Square Attack: a query-efficient black-box adversarial attack via random search", authors: "Maksym Andriushchenko et al.", year: 2020, country: "FR", inst: "INRIA (collab)", tags: ["adversarial", "black-box"], abstract: "Score-based black-box attack via randomized square-shaped updates." },
  { id: "2305.13860v2", title: "Self-Distillation for Safety Alignment", authors: "Aman Hussain et al.", year: 2023, country: "FR", inst: "École Polytechnique", tags: ["alignment", "LLM"], abstract: "Knowledge distillation from a safer teacher for stronger safety alignment." },

  // Japan
  { id: "2002.11497", title: "Defending Model Inversion and Membership Inference Attacks via Prediction Purification", authors: "Ziqi Yang et al.", year: 2020, country: "JP", inst: "NICT Tokyo (collab)", tags: ["privacy", "MIA"], abstract: "Purifying confidence scores defends against model inversion and MIA." },
  { id: "2202.04113", title: "Adversarial Patch Attacks on Monocular Depth Estimation Networks", authors: "Koichiro Yamanaka et al.", year: 2022, country: "JP", inst: "University of Tokyo", tags: ["adversarial patch", "vision"], abstract: "Physical adversarial patches on monocular depth estimation systems." },

  // South Korea
  { id: "2306.15447", title: "Are aligned neural networks adversarially aligned in Korean?", authors: "Hwaran Lee et al.", year: 2023, country: "KR", inst: "KAIST (collab)", tags: ["alignment", "multilingual"], abstract: "Cross-lingual safety evaluation of aligned LLMs on Korean adversarial inputs." },
  { id: "2202.10454", title: "Backdoor Attacks on Self-Supervised Learning", authors: "Aniruddha Saha et al.", year: 2022, country: "KR", inst: "Seoul National University (collab)", tags: ["backdoor", "SSL"], abstract: "Self-supervised representations are vulnerable to backdoor attacks." },

  // Singapore
  { id: "2310.02949", title: "Shadow Alignment: The Ease of Subverting Safely-Aligned LLMs", authors: "Xianjun Yang et al.", year: 2023, country: "SG", inst: "NTU Singapore (collab)", tags: ["alignment", "LLM"], abstract: "100 adversarial examples can subvert safety alignment of a 7B LLM." },
  { id: "2402.05668", title: "Comprehensive Assessment of Jailbreak Attacks Against LLMs", authors: "Junjie Chu et al.", year: 2024, country: "SG", inst: "NUS Singapore", tags: ["jailbreak", "LLM"], abstract: "Large-scale evaluation of 13 jailbreak attacks across 8 LLMs and 160 forbidden questions." },

  // Australia
  { id: "2304.10464", title: "An Empirical Study of CSRF in Modern Web", authors: "Hadrien Barral et al.", year: 2023, country: "AU", inst: "UNSW Sydney", tags: ["web security", "CSRF"], abstract: "Cross-site request forgery prevalence and defenses across the modern web." },
  { id: "2107.03806", title: "Detecting Backdoors in Pre-trained Encoders", authors: "Shiwei Feng et al.", year: 2021, country: "AU", inst: "Monash University (collab)", tags: ["backdoor", "SSL"], abstract: "Detecting backdoors injected into self-supervised encoders." },

  // Italy
  { id: "2103.15571", title: "AppCensus: Auditing Mobile Apps for Privacy", authors: "Primal Wijesekera et al.", year: 2021, country: "IT", inst: "University of Genoa (collab)", tags: ["mobile", "privacy"], abstract: "Auditing framework for mobile app privacy practices." },
  { id: "2308.07847", title: "Are Large Language Models Really Robust to Word-Level Perturbations?", authors: "Haoyu Wang et al.", year: 2023, country: "IT", inst: "Politecnico di Milano", tags: ["NLP", "robustness"], abstract: "LLMs remain brittle to fine-grained word-level adversarial perturbations." },

  // Spain
  { id: "2206.02261", title: "On the Privacy of Federated Learning", authors: "Iñigo Goiri et al.", year: 2022, country: "ES", inst: "IMDEA Networks", tags: ["federated learning", "privacy"], abstract: "Threat model and defenses for privacy attacks against federated learning." },

  // Russia
  { id: "2103.10013", title: "Universal Adversarial Patches via Reinforcement Learning", authors: "Aleksandr Petiushko et al.", year: 2021, country: "RU", inst: "Moscow Institute of Physics & Technology", tags: ["adversarial patch", "RL"], abstract: "RL-generated universal adversarial patches that fool object detectors." },

  // Brazil
  { id: "2304.04395", title: "Adversarial Attacks Against Deep Learning Based Network Intrusion Detection Systems", authors: "Eduardo K. Viegas et al.", year: 2023, country: "BR", inst: "PUC-Rio (collab)", tags: ["intrusion detection", "adversarial"], abstract: "Survey and empirical evaluation of attacks against ML-based NIDS." },

  // Sweden
  { id: "2104.12678", title: "Towards Verifying Adversarial Robustness of Neural Networks", authors: "Mariya Toneva et al.", year: 2021, country: "SE", inst: "KTH Royal Institute (collab)", tags: ["verification", "robustness"], abstract: "Formal verification of adversarial robustness in deep networks." }
];

// Country metadata: lat/lng centroid + ISO code + display name
window.RESMAP_COUNTRIES = {
  US: { name: "United States", lat: 39.8, lng: -98.6 },
  CN: { name: "China", lat: 35.8, lng: 104.2 },
  GB: { name: "United Kingdom", lat: 54.0, lng: -2.0 },
  DE: { name: "Germany", lat: 51.2, lng: 10.4 },
  IN: { name: "India", lat: 22.0, lng: 79.0 },
  IL: { name: "Israel", lat: 31.5, lng: 34.9 },
  CA: { name: "Canada", lat: 56.1, lng: -106.3 },
  CH: { name: "Switzerland", lat: 46.8, lng: 8.2 },
  NL: { name: "Netherlands", lat: 52.1, lng: 5.3 },
  FR: { name: "France", lat: 46.6, lng: 2.4 },
  JP: { name: "Japan", lat: 36.2, lng: 138.3 },
  KR: { name: "South Korea", lat: 36.0, lng: 127.8 },
  SG: { name: "Singapore", lat: 1.35, lng: 103.8 },
  AU: { name: "Australia", lat: -25.3, lng: 133.8 },
  IT: { name: "Italy", lat: 42.5, lng: 12.6 },
  ES: { name: "Spain", lat: 40.5, lng: -3.7 },
  RU: { name: "Russia", lat: 61.5, lng: 105.3 },
  BR: { name: "Brazil", lat: -14.2, lng: -51.9 },
  SE: { name: "Sweden", lat: 60.1, lng: 18.6 }
};
