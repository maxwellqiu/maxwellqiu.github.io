// Every fact on this site must match resume_tex/experience_bank.md.
// Never name the former employer or use healthcare words for the two
// professional-work projects.

export const person = {
  name: 'Wenyang (Maxwell) Qiu',
  headline: 'I build LLM-powered tools and test whether they hold up.',
  focus: 'test automation · LLM evaluation · machine learning',
  location: 'Montreal, QC',
  links: [
    { label: 'GitHub', href: 'https://github.com/maxwellqiu' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/wenyang-qiu-671277127/' },
    { label: 'Email', href: 'mailto:maxwell.qiu@queensu.ca' },
  ],
};

export type Link = { label: string; href: string };

export type Project = {
  title: string;
  source: string;
  summary: string;
  tags: string[];
  links?: Link[];
};

export const featured: Project[] = [
  {
    title: 'An LLM that turns test scenarios into live browser actions',
    source: 'professional work',
    summary:
      'Claude reasons over Gherkin scenarios and drives Chrome through MCP, so tests need no hardcoded selectors. It handles TOTP-based MFA, runs in CI, and replaced manual test case creation.',
    tags: ['Claude Code', 'MCP', 'BDD', 'CI'],
  },
  {
    title: 'Does a production RAG chatbot give the right answer every time?',
    source: 'professional work',
    summary:
      'I wrote 200+ test cases covering both answers and routing decisions. RAG questions came with ground-truth answers and supporting contexts, and I checked retrieval and answers against them. Every case ran 3 times, since LLM output varies between runs.',
    tags: ['RAG', 'LLM evaluation', 'pytest'],
  },
  {
    title: 'Which countries will meet the WHO breast-cancer target?',
    source: 'open source, paper submitted',
    summary:
      'A backtest of forecasting models on national breast-cancer mortality in 62 countries. The model-selection rule was committed before any projection ran, and every stage records its data snapshot hashes.',
    tags: ['Python', 'NumPyro', 'backtesting'],
    links: [{ label: 'Code on GitHub', href: 'https://github.com/maxwellqiu/gbci-forecast' }],
  },
];

export type Paper = {
  title: string;
  venue: string;
  status: 'published' | 'under review' | 'submitted' | 'working paper';
  note: string;
  links: Link[];
};

export const papers: Paper[] = [
  {
    title: 'Prediction of Patient Breast Cancer Probability',
    venue: 'Applied and Computational Engineering 47(1):207–212, March 2024. Sole author.',
    status: 'published',
    note: 'Linear-trend forecasting of breast-cancer outcomes on WHO data.',
    links: [{ label: 'DOI', href: 'https://doi.org/10.54254/2755-2721/47/20241357' }],
  },
  {
    title: 'Lightweight U-Net for Breast Ultrasound Image Segmentation',
    venue: 'First author. Under review at Computers in Biology and Medicine.',
    status: 'under review',
    note: 'Squeeze-and-Excitation blocks in a lightweight U-Net: 88.88% Dice and 81.26% mIoU with 3.10M parameters and 0.72 GFLOPs, above U-Net, Attention U-Net and a self-supervised baseline.',
    links: [
      { label: 'Preprint', href: 'https://www.researchsquare.com/article/rs-6768159/v1' },
      { label: 'Code', href: 'https://github.com/maxwellqiu/Lightweight_U-Net' },
    ],
  },
  {
    title: 'Probabilistic forecasts of national progress towards the WHO Global Breast Cancer Initiative mortality target: a hierarchical Bayesian model with backtested validation',
    venue: 'Sole author. Submitted.',
    status: 'submitted',
    note: 'Extends the 2024 paper with rolling-origin backtests and a hierarchical Bayesian trend model, and reports where the model falls short.',
    links: [{ label: 'Code', href: 'https://github.com/maxwellqiu/gbci-forecast' }],
  },
  {
    title: 'Cost-Sensitive Attrition Prediction',
    venue: "Sole author. Working paper, Queen's University, 2026.",
    status: 'working paper',
    note: 'A calibration-aware study across three datasets, with a decision threshold derived from costs and SHAP explanations. Top-10% precision 0.864, lift 1.71x.',
    links: [{ label: 'Code', href: 'https://github.com/maxwellqiu/ca-act-attrition' }],
  },
];

export const otherProjects: Project[] = [
  {
    title: 'Real vs AI-generated face images',
    source: 'course project, University of Ottawa, baseline',
    summary:
      'A ResNet-50 baseline on the DeepDetect-2025 dataset, with Grad-CAM and probability plots to see what the model looks at.',
    tags: ['PyTorch', 'computer vision'],
    links: [{ label: 'Code on GitHub', href: 'https://github.com/maxwellqiu/ai-generated-image-detection' }],
  },
  {
    title: 'Kaggle House Prices',
    source: "team project, Queen's University",
    summary:
      'I wrote the LASSO and XGBoost code (1,460 houses, 79 features, 5-fold CV). Our 50/50 blend ranked 841 of 4,916 on the public leaderboard, the top 17.1%.',
    tags: ['scikit-learn', 'XGBoost'],
  },
];
