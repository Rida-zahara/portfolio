export interface Project {
  title: string
  tagline: string
  /** Words used to match a live GitHub repo name. The first match supplies the real repo link. */
  match: string[]
  /** Exact repository URL when known. */
  repo?: string
  /** Show only if a matching public repo is found on GitHub (for projects not yet confirmed there). */
  onlyIfFound?: boolean
  /** Hide the repository button (project has no public repo link yet). */
  noLink?: boolean
  problem: string
  solution: string
  features: string[]
  tech: string[]
  /** Add a real screenshot, e.g. '/projects/claraai.png' in public/projects */
  image?: string
  demo?: string
}

export const featuredProjects: Project[] = [
  {
    title: 'ClaraAI',
    tagline: "Clinical-grade Alzheimer's detection and staging",
    match: ['clara'],
    repo: 'https://github.com/Rida-zahara/claraAi-alzhimers-predictor-supporter',
    problem:
      "Early Alzheimer's assessment depends on combining brain imaging with clinical measurements, which is slow and hard to explain to patients and families.",
    solution:
      'A multimodal model that fuses a ResNet18 image encoder with an MLP branch for clinical features, with SHAP so clinicians can see which factors drive each prediction.',
    features: [
      'MRI analysis with a ResNet18 CNN',
      'Clinical MLP using MMSE, CDR, age and brain volumes',
      'Fusion model that stages Alzheimer\u2019s from both inputs',
      'SHAP explainability for each prediction',
      'Downloadable PDF clinical reports and doctor login',
      'FastAPI backend in Docker, paired with a Flutter app',
    ],
    tech: ['Python', 'PyTorch', 'scikit-learn', 'SHAP', 'FastAPI', 'Docker', 'Flutter'],
  },
  {
    title: 'Garment Try-Off Pipeline',
    tagline: 'Clean product images from photos of people (in progress)',
    match: [],
    noLink: true,
    problem: 'Catalog-style garment images are hard to get from photos of people wearing the clothes.',
    solution:
      'A pipeline, built on Kaggle, that extracts product-style garment images. I compared a generative approach (TryOffDiff) and moved to U2NET cloth segmentation for more faithful outputs.',
    features: [
      'Generative baseline compared with segmentation',
      'U2NET cloth segmentation',
      'Ongoing work on tunic-length kurtas and reducing segmentation artifacts',
    ],
    tech: ['Python', 'PyTorch', 'Computer vision', 'U2NET', 'Kaggle'],
  },
  {
    title: 'Medical Insurance Premium Predictor',
    tagline: 'Estimating insurance premiums',
    match: ['insurance'],
    repo: 'https://github.com/Rida-zahara/InsurancePredictor',
    problem: 'Insurance premiums vary with age, gender, BMI, smoking habits and location, and are hard to estimate up front.',
    solution: 'A regression model that estimates a premium from those factors.',
    features: ['Regression model', 'Inputs: age, gender, BMI, smoking habits, location'],
    tech: ['Python', 'scikit-learn'],
  },
  {
    title: 'Credit Card Fraud Detection',
    tagline: 'Streamlit app on an ensemble model',
    match: ['fraud'],
    repo: 'https://github.com/Rida-zahara/Fraud-Detection',
    problem: 'Fraudulent card transactions need to be flagged quickly among large volumes of normal ones.',
    solution: 'A web app that predicts whether a transaction is fraudulent using a trained ensemble machine learning model.',
    features: ['Ensemble machine learning model', 'Streamlit interface for real-time predictions'],
    tech: ['Python', 'Streamlit', 'scikit-learn'],
  },
  {
    title: 'EcoPulse Pro',
    tagline: 'AI sustainability command center',
    match: ['ecopulse', 'eco_pulse'],
    repo: 'https://github.com/Rida-zahara/eco_pulse_pro',
    problem: 'Organizations manage energy, water and carbon reactively, after the waste has already happened.',
    solution: 'One dashboard that combines real-time monitoring, carbon tracking, anomaly detection, forecasting and an AI copilot, so teams can act early.',
    features: [
      'Live KPI dashboard for energy, water, carbon and ESG score',
      'Anomaly alerts using Z-score and IQR detection',
      '7-day forecasts with confidence intervals',
      'Scenario simulator and carbon calculator',
      'AI sustainability copilot chat',
    ],
    tech: ['JavaScript', 'Chart.js', 'FastAPI', 'Pandas', 'NumPy', 'Generative AI'],
  },
  {
    title: 'Movie Genre Classification',
    tagline: 'Predicting genres from plot summaries',
    match: ['genre'],
    repo: 'https://github.com/Rida-zahara/MOVIE-GENRE-CLASSIFICATION',
    problem: 'Genres are tedious to assign by hand across large catalogs of films.',
    solution: 'An NLP model that predicts a movie\u2019s genre from its plot summary, with real-time predictions in the browser.',
    features: ['TF-IDF text features', 'Linear SVC classifier', 'Streamlit interface for real-time predictions'],
    tech: ['Python', 'NLP', 'TF-IDF', 'Linear SVC', 'Streamlit'],
  },
  {
    title: 'Student Performance Predictor',
    tagline: 'Forecasting academic outcomes',
    match: ['student'],
    repo: 'https://github.com/Rida-zahara/StudentPerformancePredictor',
    problem: 'Students who need support are often identified only after results arrive.',
    solution: 'A machine learning model that predicts academic performance from study time, attendance, family support and previous grades.',
    features: ['Inputs: study time, attendance, family support, previous grades', 'Regression or classification models'],
    tech: ['Python', 'Machine Learning'],
  },
  {
    title: 'A.W.A.S.P.',
    tagline: 'Wi-Fi security robot',
    match: ['wasp', 'a.w.a.s.p', 'awasp'],
    onlyIfFound: true,
    problem: 'Wi-Fi coverage and security checks inside a building are usually manual and stationary.',
    solution: 'A mobile robot that moves through a space, localizes itself with LiDAR, and monitors Wi-Fi security as it goes.',
    features: ['Wi-Fi security monitoring', 'Robot localization with RPLIDAR A1', 'Four-motor drive using an L298N driver', 'ESP32 DevKit V1 controller'],
    tech: ['ESP32', 'RPLIDAR A1', 'L298N', 'Embedded C/C++'],
  },
  {
    title: 'Spam SMS Detector',
    tagline: 'Text classification with classical NLP',
    match: ['spam'],
    onlyIfFound: true,
    problem: 'Unwanted and fraudulent text messages are hard to filter by keyword rules alone.',
    solution: 'A Naive Bayes classifier trained on TF-IDF features, served through a Streamlit interface.',
    features: ['TF-IDF text features', 'Naive Bayes classification', 'Streamlit web interface'],
    tech: ['Python', 'TF-IDF', 'Naive Bayes', 'NLP', 'Streamlit'],
  },
]
