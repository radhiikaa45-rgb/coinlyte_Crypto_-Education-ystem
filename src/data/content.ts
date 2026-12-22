export type LearningVisualKey =
  | 'fundamentals'
  | 'bitcoin'
  | 'ethereum'
  | 'blockchain'
  | 'market'
  | 'research'
  | 'risk';

export interface LearningTopic {
  id: string;
  index: string;
  title: string;
  shortDescription: string;
  overview: string;
  visualKey: LearningVisualKey;
  estimatedRead: string;
  level: 'Core Foundation' | 'Technical Layer' | 'Analytical Skill';
  keyConcepts: {
    term: string;
    explanation: string;
  }[];
  quiz: {
    question: string;
    options: string[];
    correctIndex: number;
    explanation: string;
  };
}

export type CourseCategory = 'All' | 'Beginner' | 'Advanced';

export interface CourseItem {
  id: string;
  title: string;
  category: 'Beginner' | 'Advanced';
  format: string;
  duration: string;
  priceLabel: string; // Editable placeholder — do not invent prices
  imageUrl?: string;
  visualKey: LearningVisualKey;
  description: string;
  outcomes: string[];
  modules: {
    number: string;
    title: string;
    lessons: string;
  }[];
}

export interface VideoItem {
  id: string;
  title: string;
  topic: string;
  duration: string;
  summary: string;
  youtubeUrl: string; // Replace with real video URL when published
  isPlaceholderUrl: boolean;
  visualKey: LearningVisualKey;
  seriesLabel: string;
}

export interface WhyPillar {
  index: string;
  title: string;
  description: string;
  detail: string;
}

export interface CyclePhase {
  id: string;
  label: string;
  timeframeLabel: string;
  description: string;
  focusPoint: string;
  xPercent: number;
  yPercent: number;
}

/**
 * Generated editorial visual asset paths
 */
export const GENERATED_MEDIA = {
  cryptoFundamentals: '/src/assets/images/course_crypto_fundamentals_1797933451820.jpg',
  ethereumDefi: '/src/assets/images/course_ethereum_defi_1797933450588.jpg',
  blockchainTech: '/src/assets/images/course_blockchain_tech_1797933452172.jpg',
  marketAnalysis: '/src/assets/images/course_market_analysis_1797933451859.jpg',
  aboutStudio: '/src/assets/images/about_education_studio_1797933453457.jpg',
} as const;

export const LEARNING_TOPICS: LearningTopic[] = [
  {
    id: 'crypto-fundamentals',
    index: '01',
    title: 'Cryptocurrency Fundamentals',
    shortDescription:
      'Build clarity around digital money, private and public keys, wallets, exchanges, and how value moves without intermediaries.',
    overview:
      'Before analyzing charts or new protocols, every learner benefits from understanding how cryptocurrencies differ from traditional banking ledgers. This track covers cryptography basics, self-custody concepts, and common terminology in plain English.',
    visualKey: 'fundamentals',
    estimatedRead: '12 min guide',
    level: 'Core Foundation',
    keyConcepts: [
      {
        term: 'Public & Private Keys',
        explanation:
          'A public address works like a mailbox others can send assets to; the private key is the cryptographic proof that authorizes spending.',
      },
      {
        term: 'Hot vs. Cold Custody',
        explanation:
          'Online wallets prioritize convenience for small balances, while hardware or offline devices keep signing keys isolated from internet threats.',
      },
      {
        term: 'Peer-to-Peer Settlement',
        explanation:
          'Transactions broadcast directly to a decentralized network of nodes that verify rules mathematically instead of relying on a single clearinghouse.',
      },
    ],
    quiz: {
      question: 'Which piece of information must always remain strictly private?',
      options: [
        'Your public receiving address',
        'Your seed phrase and private key',
        'A public transaction hash',
        'The current block height',
      ],
      correctIndex: 1,
      explanation:
        'Anyone with your private key or recovery seed phrase can authorize transactions from your wallet, regardless of device.',
    },
  },
  {
    id: 'bitcoin',
    index: '02',
    title: 'Bitcoin',
    shortDescription:
      'Understand fixed supply, Proof-of-Work mining, halving cycles, node verification, and why Bitcoin launched the modern crypto era.',
    overview:
      'Bitcoin introduced a verifiable solution to digital scarcity without a central issuer. Explore how blocks are mined, why difficulty adjusts automatically every two weeks, and how predictable issuance shapes long-term narratives.',
    visualKey: 'bitcoin',
    estimatedRead: '15 min guide',
    level: 'Core Foundation',
    keyConcepts: [
      {
        term: '21 Million Supply Cap',
        explanation:
          'Protocol rules limit total issuance to 21 million BTC, enforced independently by full nodes running consensus software worldwide.',
      },
      {
        term: 'The Halving Schedule',
        explanation:
          'Every 210,000 blocks (roughly four years), the new block subsidy paid to miners is cut in half, steadily reducing new supply inflow.',
      },
      {
        term: 'Proof-of-Work Security',
        explanation:
          'Miners expend real-world energy to solve cryptographic puzzles, creating a costly physical barrier against rewriting historical transactions.',
      },
    ],
    quiz: {
      question: 'What happens approximately every 210,000 blocks on the Bitcoin network?',
      options: [
        'The maximum supply cap doubles',
        'Transaction history is erased',
        'The miner block subsidy is cut in half',
        'All wallets require a new password',
      ],
      correctIndex: 2,
      explanation:
        'Each halving reduces new BTC issued per block by 50%, slowing the rate at which new supply enters circulation.',
    },
  },
  {
    id: 'ethereum',
    index: '03',
    title: 'Ethereum',
    shortDescription:
      'Explore programmable blockchains, smart contracts, gas mechanics, Proof-of-Stake validators, and Layer 2 scaling networks.',
    overview:
      'Ethereum expanded blockchain utility from value transfer into a global programmable computer. Learn how developers deploy decentralized applications, how staking secures the network, and why rollups help scale throughput.',
    visualKey: 'ethereum',
    estimatedRead: '14 min guide',
    level: 'Technical Layer',
    keyConcepts: [
      {
        term: 'Smart Contracts',
        explanation:
          'Self-executing code stored on-chain that enforces predefined conditions automatically without manual arbitration.',
      },
      {
        term: 'Gas & Fee Markets',
        explanation:
          'Every computation consumes gas paid in ETH, deterring spam and allocating limited block space during periods of high demand.',
      },
      {
        term: 'Layer 2 Rollups',
        explanation:
          'Secondary networks process transactions off the main chain before posting compressed proofs back to Ethereum for inherited security.',
      },
    ],
    quiz: {
      question: 'Why does Ethereum charge gas fees for network transactions?',
      options: [
        'To pay advertising costs for decentralized apps',
        'To price computational resources and deter network spam',
        'To reverse confirmed transactions manually',
        'To guarantee every token appreciates in value',
      ],
      correctIndex: 1,
      explanation:
        'Gas measures computation and ensures scarce block space is allocated efficiently while compensating validators and preventing abuse.',
    },
  },
  {
    id: 'blockchain-technology',
    index: '04',
    title: 'Blockchain Technology',
    shortDescription:
      'Demystify cryptographic hashing, Merkle trees, consensus mechanisms, immutability, and the scalability trilemma.',
    overview:
      'A blockchain is a linked data structure synchronized across independent computers. This lesson explains how each block references the previous cryptographic hash, preventing silent tampering while maintaining transparency.',
    visualKey: 'blockchain',
    estimatedRead: '16 min guide',
    level: 'Technical Layer',
    keyConcepts: [
      {
        term: 'Cryptographic Hashing',
        explanation:
          'One-way mathematical functions convert any data input into a fixed-length fingerprint where even a single-character edit changes the output.',
      },
      {
        term: 'Consensus Mechanisms',
        explanation:
          'Algorithms like Proof-of-Work and Proof-of-Stake allow distributed participants who do not trust one another to agree on a single ledger state.',
      },
      {
        term: 'The Scalability Trilemma',
        explanation:
          'Networks continuously balance decentralization, security, and throughput—optimizing one dimension typically introduces trade-offs in another.',
      },
    ],
    quiz: {
      question: 'What links one block securely to the block that came immediately before it?',
      options: [
        'A centralized database password',
        'The cryptographic hash of the previous block header',
        'A manual signature from a bank manager',
        'The local time zone of the sender',
      ],
      correctIndex: 1,
      explanation:
        'Each block embeds the previous block’s hash, so modifying historical data invalidates every subsequent block in the chain.',
    },
  },
  {
    id: 'crypto-market-analysis',
    index: '05',
    title: 'Crypto Market Analysis',
    shortDescription:
      'Read market structure, liquidity flows, market cap versus circulating supply, dominance metrics, and recurring cycle behavior.',
    overview:
      'Sound market literacy begins with knowing what price charts can and cannot tell you. Focus on objective metrics—liquidity, market capitalization, trading volume, and macro cycles—rather than reacting emotionally to headlines.',
    visualKey: 'market',
    estimatedRead: '13 min guide',
    level: 'Analytical Skill',
    keyConcepts: [
      {
        term: 'Market Cap vs. FDV',
        explanation:
          'Comparing circulating market cap with Fully Diluted Valuation highlights potential future supply unlocks and dilution pressure.',
      },
      {
        term: 'Order Book Liquidity',
        explanation:
          'Deeper liquidity absorbs large orders with minimal slippage; thin markets amplify sudden volatility in both directions.',
      },
      {
        term: 'Market Dominance',
        explanation:
          'Tracking Bitcoin’s share of total crypto capitalization helps visualize how capital rotates between defensive and higher-beta segments.',
      },
    ],
    quiz: {
      question: 'What does comparing circulating market cap against Fully Diluted Valuation (FDV) help reveal?',
      options: [
        'Guaranteed short-term profit targets',
        'How much future token supply is yet to enter circulation',
        'The personal identity of anonymous wallet owners',
        'Exact dates of future regulatory approvals',
      ],
      correctIndex: 1,
      explanation:
        'A wide gap between circulating market cap and FDV indicates significant locked or unvested supply that could create dilution over time.',
    },
  },
  {
    id: 'fundamental-research',
    index: '06',
    title: 'Fundamental Research',
    shortDescription:
      'Evaluate whitepapers, tokenomics, real protocol utility, developer activity, security audits, and governance transparency.',
    overview:
      'Replace hype with a repeatable research framework. Learn how to inspect token distribution schedules, verify whether a project solves a real problem, and separate transparent engineering from marketing promises.',
    visualKey: 'research',
    estimatedRead: '15 min guide',
    level: 'Analytical Skill',
    keyConcepts: [
      {
        term: 'Token Utility & Accrual',
        explanation:
          'Ask why the protocol needs its own token at all and examine how usage ties to sustainable demand rather than inflationary rewards.',
      },
      {
        term: 'Allocation & Vesting',
        explanation:
          'Healthy distribution schedules disclose team, investor, and treasury lockups clearly to prevent asymmetric unlock shocks.',
      },
      {
        term: 'Audits & Open-Source Code',
        explanation:
          'Independent security reviews reduce known vulnerabilities—though an audit is a snapshot in time, never an absolute guarantee of safety.',
      },
    ],
    quiz: {
      question: 'Which factor should be examined closely inside a project’s tokenomics section?',
      options: [
        'Social media follower counts alone',
        'Vesting schedules, emission rates, and token allocation',
        'The color palette of the marketing website',
        'Celebrity endorsements posted online',
      ],
      correctIndex: 1,
      explanation:
        'Understanding supply emissions, team/investor allocations, and unlock timelines reveals structural dilution risks.',
    },
  },
  {
    id: 'risk-management',
    index: '07',
    title: 'Risk Management',
    shortDescription:
      'Master capital preservation principles, volatility awareness, scam recognition, portfolio sizing frameworks, and emotional discipline.',
    overview:
      'Cryptocurrency markets operate 24/7 and experience sharp drawdowns. Sustainable learning prioritizes protecting downside first—recognizing phishing attempts, avoiding excessive leverage, and building written decision checklists.',
    visualKey: 'risk',
    estimatedRead: '11 min guide',
    level: 'Analytical Skill',
    keyConcepts: [
      {
        term: 'Asymmetry of Drawdowns',
        explanation:
          'A 50% decline requires a 100% recovery just to return to breakeven; managing downside exposure mathematically preserves optionality.',
      },
      {
        term: 'Operational Security',
        explanation:
          'Hardware verification, bookmarking official URLs, and revoking unused contract approvals prevent irreversible human-error losses.',
      },
      {
        term: 'Avoiding Leverage Traps',
        explanation:
          'Borrowed margin magnifies minor volatility into forced liquidations, removing time as an advantage during market swings.',
      },
    ],
    quiz: {
      question: 'If an asset declines by 50%, what percentage gain is required to return to the original level?',
      options: ['50%', '75%', '100%', '150%'],
      correctIndex: 2,
      explanation:
        'Going from 100 down to 50 is a 50% loss; climbing back from 50 to 100 requires doubling (+100%).',
    },
  },
];

export const COURSES: CourseItem[] = [
  {
    id: 'course-fundamentals',
    title: 'Cryptocurrency Fundamentals Blueprint',
    category: 'Beginner',
    format: 'Self-Paced Video Curriculum',
    duration: '6 Core Modules',
    priceLabel: 'Price: TBA',
    imageUrl: GENERATED_MEDIA.cryptoFundamentals,
    visualKey: 'fundamentals',
    description:
      'A structured starting point for newcomers seeking clear, jargon-free mastery of how crypto assets, wallets, networks, and exchanges operate safely.',
    outcomes: [
      'Navigate wallets, seed phrases, and security hygiene confidently',
      'Distinguish networks, coins, tokens, and stablecoins',
      'Build an objective learning routine without chasing hype',
    ],
    modules: [
      { number: '01', title: 'Why Digital Assets Exist', lessons: '4 lessons' },
      { number: '02', title: 'Cryptography, Keys & Addresses', lessons: '5 lessons' },
      { number: '03', title: 'Wallets & Self-Custody Practices', lessons: '6 lessons' },
      { number: '04', title: 'Understanding Exchanges & Transfers', lessons: '4 lessons' },
      { number: '05', title: 'Core Terminology & Asset Categories', lessons: '5 lessons' },
      { number: '06', title: 'Beginner Security & Scam Checklist', lessons: '4 lessons' },
    ],
  },
  {
    id: 'course-bitcoin',
    title: 'Bitcoin Deep Dive: Monetary Architecture',
    category: 'Beginner',
    format: 'Structured Visual Course',
    duration: '5 Core Modules',
    priceLabel: 'Price: TBA',
    visualKey: 'bitcoin',
    description:
      'Go beyond surface headlines to understand Bitcoin’s fixed supply rules, mining economics, halving cycles, UTXO model, and Lightning fundamentals.',
    outcomes: [
      'Explain Proof-of-Work and difficulty adjustments clearly',
      'Analyze issuance schedules and halving milestones',
      'Understand full nodes, verification, and Layer 2 scaling',
    ],
    modules: [
      { number: '01', title: 'Monetary History & Digital Scarcity', lessons: '3 lessons' },
      { number: '02', title: 'Transactions, UTXOs & Signatures', lessons: '4 lessons' },
      { number: '03', title: 'Mining, Energy & Difficulty Adjustment', lessons: '5 lessons' },
      { number: '04', title: 'The Halving Cycle & Supply Curve', lessons: '4 lessons' },
      { number: '05', title: 'Nodes, Governance & Lightning Basics', lessons: '4 lessons' },
    ],
  },
  {
    id: 'course-blockchain',
    title: 'Blockchain & Smart Contract Foundations',
    category: 'Beginner',
    format: 'Interactive Conceptual Track',
    duration: '5 Core Modules',
    priceLabel: 'Price: TBA',
    imageUrl: GENERATED_MEDIA.blockchainTech,
    visualKey: 'blockchain',
    description:
      'Understand the engineering pillars powering decentralized networks—hashing, consensus designs, smart contracts, and Ethereum scaling layers.',
    outcomes: [
      'Trace how transactions move from mempool to final block',
      'Compare Proof-of-Work, Proof-of-Stake, and rollups',
      'Recognize real-world use cases versus technical buzzwords',
    ],
    modules: [
      { number: '01', title: 'Distributed Ledgers & Hashing', lessons: '4 lessons' },
      { number: '02', title: 'Block Structure & Merkle Trees', lessons: '4 lessons' },
      { number: '03', title: 'Consensus Models Compared', lessons: '5 lessons' },
      { number: '04', title: 'Smart Contracts & Virtual Machines', lessons: '4 lessons' },
      { number: '05', title: 'Layer 2 Scaling & Interoperability', lessons: '4 lessons' },
    ],
  },
  {
    id: 'course-ethereum',
    title: 'Ethereum Ecosystem & On-Chain Mechanics',
    category: 'Advanced',
    format: 'Deep-Dive Research Track',
    duration: '6 Core Modules',
    priceLabel: 'Price: TBA',
    imageUrl: GENERATED_MEDIA.ethereumDefi,
    visualKey: 'ethereum',
    description:
      'An in-depth look at Ethereum’s execution and consensus layers, fee burn dynamics, staking architecture, rollups, and DeFi protocol mechanics.',
    outcomes: [
      'Read block explorers and smart contract interactions accurately',
      'Evaluate Layer 2 trade-offs in security and liquidity',
      'Understand protocol-level risks across decentralized finance',
    ],
    modules: [
      { number: '01', title: 'Ethereum Architecture & Accounts', lessons: '4 lessons' },
      { number: '02', title: 'Gas Markets & Fee Burn Dynamics', lessons: '4 lessons' },
      { number: '03', title: 'Validators, Staking & Slashing Risks', lessons: '5 lessons' },
      { number: '04', title: 'Rollups, Blobs & Modularity', lessons: '5 lessons' },
      { number: '05', title: 'Core DeFi Primitives Explained', lessons: '6 lessons' },
      { number: '06', title: 'Smart Contract Risk Evaluation', lessons: '4 lessons' },
    ],
  },
  {
    id: 'course-market-research',
    title: 'Market Analysis & Fundamental Research',
    category: 'Advanced',
    format: 'Analytical Case-Study Track',
    duration: '7 Core Modules',
    priceLabel: 'Price: TBA',
    imageUrl: GENERATED_MEDIA.marketAnalysis,
    visualKey: 'market',
    description:
      'Develop a disciplined research workflow combining tokenomics audits, macro liquidity context, cycle awareness, and objective risk-reward thinking.',
    outcomes: [
      'Build repeatable fundamental research memos from scratch',
      'Evaluate token emissions, vesting cliffs, and demand drivers',
      'Interpret market cycles without emotional confirmation bias',
    ],
    modules: [
      { number: '01', title: 'Market Structure & Liquidity Basics', lessons: '4 lessons' },
      { number: '02', title: 'Reading Supply, Cap & FDV Metrics', lessons: '4 lessons' },
      { number: '03', title: 'Tokenomics & Vesting Diagnostics', lessons: '6 lessons' },
      { number: '04', title: 'Evaluating Real Protocol Activity', lessons: '5 lessons' },
      { number: '05', title: 'Macro Cycles & Capital Rotation', lessons: '5 lessons' },
      { number: '06', title: 'Written Risk & Drawdown Frameworks', lessons: '4 lessons' },
      { number: '07', title: 'Research Synthesis Workshop', lessons: '3 lessons' },
    ],
  },
  {
    id: 'course-risk',
    title: 'Crypto Risk & Capital Discipline Framework',
    category: 'Advanced',
    format: 'Structured Decision Playbook',
    duration: '4 Core Modules',
    priceLabel: 'Price: TBA',
    visualKey: 'risk',
    description:
      'Learn structured frameworks for downside protection, operational security, behavioral bias control, and navigating volatile 24/7 digital markets.',
    outcomes: [
      'Design personal checklists for high-volatility environments',
      'Identify structural, counterparty, and custody risks early',
      'Apply disciplined decision-making independent of market noise',
    ],
    modules: [
      { number: '01', title: 'Volatility Math & Drawdown Recovery', lessons: '4 lessons' },
      { number: '02', title: 'Counterparty & Custody Risk Mapping', lessons: '4 lessons' },
      { number: '03', title: 'Cognitive Biases in Crypto Markets', lessons: '5 lessons' },
      { number: '04', title: 'Building an Educational Review Journal', lessons: '3 lessons' },
    ],
  },
];

export const YOUTUBE_VIDEOS: VideoItem[] = [
  {
    id: 'vid-01',
    title: 'Cryptocurrency Explained From Zero — Complete Beginner Guide',
    topic: 'Fundamentals',
    duration: '18:24',
    seriesLabel: 'Episode 01',
    summary:
      'A clear walkthrough of what digital currencies are, why public ledgers matter, and how newcomers can start learning responsibly.',
    youtubeUrl: 'https://www.youtube.com/@YOUR_CHANNEL_HANDLE',
    isPlaceholderUrl: true,
    visualKey: 'fundamentals',
  },
  {
    id: 'vid-02',
    title: 'How Bitcoin Actually Works (Mining, Halving & 21M Supply)',
    topic: 'Bitcoin',
    duration: '15:10',
    seriesLabel: 'Episode 02',
    summary:
      'Visual breakdown of Proof-of-Work, block verification, and the predictable issuance rule built into Bitcoin’s protocol.',
    youtubeUrl: 'https://www.youtube.com/@YOUR_CHANNEL_HANDLE',
    isPlaceholderUrl: true,
    visualKey: 'bitcoin',
  },
  {
    id: 'vid-03',
    title: 'Ethereum & Smart Contracts Made Simple for Beginners',
    topic: 'Ethereum',
    duration: '14:42',
    seriesLabel: 'Episode 03',
    summary:
      'How programmable contracts run autonomously on-chain, what gas pays for, and why Layer 2 scaling networks exist.',
    youtubeUrl: 'https://www.youtube.com/@YOUR_CHANNEL_HANDLE',
    isPlaceholderUrl: true,
    visualKey: 'ethereum',
  },
  {
    id: 'vid-04',
    title: 'Blockchain Technology Visualized: Blocks, Hashes & Consensus',
    topic: 'Blockchain',
    duration: '12:56',
    seriesLabel: 'Episode 04',
    summary:
      'See step by step why cryptographic chaining makes historical records tamper-resistant across global nodes.',
    youtubeUrl: 'https://www.youtube.com/@YOUR_CHANNEL_HANDLE',
    isPlaceholderUrl: true,
    visualKey: 'blockchain',
  },
  {
    id: 'vid-05',
    title: 'How to Read Market Cap, Supply & FDV Before Researching Any Coin',
    topic: 'Research',
    duration: '16:08',
    seriesLabel: 'Episode 05',
    summary:
      'Stop getting misled by low unit prices. Learn the exact supply metrics needed to understand realistic valuation scale.',
    youtubeUrl: 'https://www.youtube.com/@YOUR_CHANNEL_HANDLE',
    isPlaceholderUrl: true,
    visualKey: 'market',
  },
  {
    id: 'vid-06',
    title: 'Essential Crypto Risk Management & Wallet Security Habits',
    topic: 'Risk Management',
    duration: '13:35',
    seriesLabel: 'Episode 06',
    summary:
      'Practical security checklists covering phishing defense, seed phrase protection, and navigating volatility with calm logic.',
    youtubeUrl: 'https://www.youtube.com/@YOUR_CHANNEL_HANDLE',
    isPlaceholderUrl: true,
    visualKey: 'risk',
  },
];

export const WHY_PILLARS: WhyPillar[] = [
  {
    index: '01',
    title: 'Beginner-Friendly Learning',
    description:
      'Every lesson begins from first principles, assuming zero prior finance or computer science background so anyone can build confidence steadily.',
    detail: 'Progressive onboarding path',
  },
  {
    index: '02',
    title: 'Simple Explanations',
    description:
      'Dense cryptographic and economic concepts are distilled into clean diagrams, everyday analogies, and concise visual walkthroughs.',
    detail: 'Plain-language clarity',
  },
  {
    index: '03',
    title: 'Fundamental Knowledge',
    description:
      'Rather than chasing short-term price speculation, COINLYTE emphasizes enduring literacy—protocol design, tokenomics, and risk discipline.',
    detail: 'Research-first perspective',
  },
  {
    index: '04',
    title: 'Structured Courses',
    description:
      'Step smoothly from introductory concepts to advanced analytical frameworks through logically sequenced modules and self-check reviews.',
    detail: 'Modular curriculum architecture',
  },
  {
    index: '05',
    title: 'Educational Community',
    description:
      'Learn alongside thoughtful peers across our video channel and community spaces focused on respectful questions, critical thinking, and long-term growth.',
    detail: 'Curiosity-driven environment',
  },
];

export const MARKET_CYCLE_PHASES: CyclePhase[] = [
  {
    id: 'accumulation',
    label: 'Accumulation',
    timeframeLabel: 'Phase 01',
    description:
      'Quiet sideways activity after extended drawdowns. Headlines are subdued while patient learners focus on protocol fundamentals and long-term mechanics.',
    focusPoint: 'Study technology, token supply schedules, and custody security.',
    xPercent: 14,
    yPercent: 72,
  },
  {
    id: 'expansion',
    label: 'Expansion',
    timeframeLabel: 'Phase 02',
    description:
      'Rising participation and liquidity expand overall network activity. New narratives attract mainstream curiosity and rapid price discovery.',
    focusPoint: 'Separate sustainable utility from hype and check FDV dilution.',
    xPercent: 42,
    yPercent: 34,
  },
  {
    id: 'distribution',
    label: 'Distribution',
    timeframeLabel: 'Phase 03',
    description:
      'Heightened euphoria and sharp two-way volatility emerge near cycle peaks as early participants rebalance against crowded sentiment.',
    focusPoint: 'Review emotional biases, risk tolerance, and written rules.',
    xPercent: 66,
    yPercent: 20,
  },
  {
    id: 'reset',
    label: 'Reset',
    timeframeLabel: 'Phase 04',
    description:
      'Leverage unwinds and speculative interest cools. Strong engineering teams continue building while the market clears excess froth.',
    focusPoint: 'Prioritize capital preservation and objective post-mortem review.',
    xPercent: 88,
    yPercent: 64,
  },
];
