import { Presentation, PresentationFile } from "@oai/artifact-tool";

const OUT = "C:/Users/hp_/Desktop/LinguaForgeApp/PulseGuardAI/deck_output/SHIVAM_MSC_I_PulseGuardAI_Complete_Checklist_Deck.pptx";

const W = 1280;
const H = 720;
const C = {
  navy: "#102033",
  teal: "#0F766E",
  teal2: "#0B9B8A",
  blue: "#2563EB",
  sky: "#D8F3F0",
  mint: "#E9F8F5",
  pale: "#F6FAFB",
  ink: "#172033",
  muted: "#5B6B7A",
  line: "#D6E4E8",
  coral: "#E76F51",
  yellow: "#F4B942",
  white: "#FFFFFF",
};

const FONT = {
  title: "Poppins",
  body: "Lato",
  mono: "Consolas",
};

const ppt = Presentation.create({ slideSize: { width: W, height: H } });

function addText(slide, text, left, top, width, height, opts = {}) {
  const s = slide.shapes.add({
    geometry: "rect",
    position: { left, top, width, height },
    fill: opts.fill ?? "#FFFFFF00",
    line: { width: 0, fill: "#FFFFFF00" },
  });
  s.text = text;
  s.text.typeface = opts.typeface ?? FONT.body;
  s.text.fontSize = opts.fontSize ?? 26;
  s.text.color = opts.color ?? C.ink;
  s.text.bold = opts.bold ?? false;
  s.text.alignment = opts.align ?? "left";
  s.text.verticalAlignment = opts.valign ?? "top";
  s.text.insets = opts.insets ?? { left: 6, right: 6, top: 4, bottom: 4 };
  s.text.autoFit = opts.autoFit ?? "shrinkText";
  return s;
}

function addTitle(slide, title, kicker = "PulseGuard AI | Data Science and Data Mining") {
  addText(slide, kicker, 70, 28, 850, 28, {
    fontSize: 18,
    color: C.teal,
    bold: true,
    typeface: FONT.body,
  });
  addText(slide, title, 66, 60, 920, 72, {
    fontSize: 42,
    color: C.navy,
    bold: true,
    typeface: FONT.title,
  });
  slide.shapes.add({
    geometry: "rect",
    position: { left: 70, top: 132, width: 150, height: 5 },
    fill: C.teal2,
    line: { width: 0, fill: C.teal2 },
  });
}

function addFooter(slide, n) {
  addText(slide, "PulseGuard AI | Chronic-care risk prediction", 70, 674, 620, 24, {
    fontSize: 14,
    color: C.muted,
  });
  addText(slide, String(n).padStart(2, "0"), 1170, 670, 50, 28, {
    fontSize: 16,
    color: C.teal,
    bold: true,
    align: "right",
  });
}

function addBg(slide) {
  slide.background.fill = C.pale;
  slide.shapes.add({
    geometry: "ellipse",
    position: { left: 1035, top: -80, width: 330, height: 330 },
    fill: "#D8F3F0",
    line: { width: 0, fill: "#D8F3F0" },
  });
  slide.shapes.add({
    geometry: "ellipse",
    position: { left: 1110, top: 55, width: 90, height: 90 },
    fill: "#FFFFFF99",
    line: { width: 0, fill: "#FFFFFF00" },
  });
}

function addCard(slide, left, top, width, height, opts = {}) {
  return slide.shapes.add({
    geometry: "roundRect",
    position: { left, top, width, height },
    fill: opts.fill ?? C.white,
    line: { width: opts.lineWidth ?? 1.2, fill: opts.line ?? C.line },
    adjustmentList: [{ name: "adj", formula: "val 9000" }],
  });
}

function bulletBlock(slide, title, bullets, left, top, width, height, accent = C.teal) {
  addCard(slide, left, top, width, height);
  slide.shapes.add({
    geometry: "rect",
    position: { left, top, width: 8, height },
    fill: accent,
    line: { width: 0, fill: accent },
  });
  addText(slide, title, left + 26, top + 18, width - 42, 34, {
    fontSize: 24,
    color: C.navy,
    bold: true,
    typeface: FONT.title,
  });
  addText(slide, bullets.map((b) => `- ${b}`).join("\n"), left + 28, top + 62, width - 50, height - 78, {
    fontSize: 21,
    color: C.ink,
    typeface: FONT.body,
  });
}

function metric(slide, label, value, left, top, color = C.teal) {
  addCard(slide, left, top, 245, 112, { fill: C.white });
  addText(slide, value, left + 18, top + 18, 210, 38, {
    fontSize: 32,
    color,
    bold: true,
    typeface: FONT.title,
  });
  addText(slide, label, left + 18, top + 62, 210, 36, {
    fontSize: 18,
    color: C.muted,
  });
}

function notebookPanel(slide, left, top, width, height, title, code, notes) {
  addCard(slide, left, top, width, height, { fill: C.white, line: "#C8D7DD" });
  slide.shapes.add({
    geometry: "roundRect",
    position: { left: left + 18, top: top + 20, width: width - 36, height: height * 0.52 },
    fill: "#162033",
    line: { width: 0, fill: "#162033" },
    adjustmentList: [{ name: "adj", formula: "val 7000" }],
  });
  addText(slide, "Google Colab - " + title, left + 34, top + 32, width - 68, 28, {
    fontSize: 17,
    color: "#B6F3EA",
    bold: true,
  });
  addText(slide, code, left + 34, top + 70, width - 68, height * 0.40, {
    fontSize: 16,
    color: C.white,
    typeface: FONT.mono,
  });
  addText(slide, notes.map((n) => `- ${n}`).join("\n"), left + 28, top + height * 0.58, width - 56, height * 0.34, {
    fontSize: 19,
    color: C.ink,
  });
}

function addSlide(title, n) {
  const slide = ppt.slides.add();
  addBg(slide);
  addTitle(slide, title);
  addFooter(slide, n);
  return slide;
}

// 1
{
  const slide = ppt.slides.add();
  slide.background.fill = C.navy;
  slide.shapes.add({
    geometry: "ellipse",
    position: { left: 850, top: -120, width: 520, height: 520 },
    fill: "#0B9B8A55",
    line: { width: 0, fill: "#0B9B8A55" },
  });
  addText(slide, "PULSEGUARD AI", 74, 86, 740, 78, {
    fontSize: 54,
    color: C.white,
    bold: true,
    typeface: FONT.title,
  });
  addText(slide, "Predictive Chronic-Care Monitoring Using Machine Learning", 80, 170, 780, 74, {
    fontSize: 30,
    color: "#D8F3F0",
    typeface: FONT.title,
  });
  addText(slide, "Data Science and Data Mining Project", 80, 260, 560, 40, {
    fontSize: 24,
    color: C.white,
    bold: true,
  });
  addCard(slide, 80, 332, 600, 170, { fill: "#FFFFFF14", line: "#FFFFFF55" });
  addText(slide, "Class: MSc I\nTeam Member: Shivam\nRoll No.: 21\nProject Topic: Chronic-care deterioration risk prediction", 106, 358, 540, 120, {
    fontSize: 23,
    color: C.white,
  });
  addText(slide, "Short-term deterioration risk prediction from vitals, glucose, sleep, adherence, symptoms, stress, and activity.", 80, 560, 900, 58, {
    fontSize: 23,
    color: "#EAF7F5",
  });
  addText(slide, "01", 1170, 670, 50, 28, { fontSize: 16, color: "#B6F3EA", bold: true, align: "right" });
}

// 2
{
  const slide = addSlide("Project Topic and Motivation", 2);
  bulletBlock(slide, "Project Topic", [
    "PulseGuard AI predicts short-term health deterioration risk for chronic-care patients.",
    "It converts daily patient logs into useful ML features and risk scores.",
    "The output supports patients, caregivers, and doctors with early warning alerts.",
  ], 70, 180, 535, 330, C.teal);
  bulletBlock(slide, "Motivation", [
    "Chronic diseases need regular monitoring, but manual logs are often incomplete.",
    "Small changes in sleep, glucose, symptoms, stress, and medication adherence can signal risk.",
    "A data-driven system can help identify warning signs before an emergency happens.",
  ], 675, 180, 535, 330, C.coral);
}

// 3
{
  const slide = addSlide("Problem Statement", 3);
  bulletBlock(slide, "Real-World Healthcare Problem", [
    "Patients with diabetes, heart conditions, and other chronic diseases need continuous tracking.",
    "Health deterioration may develop gradually through multiple small signals.",
    "Manual tracking is slow, inconsistent, and difficult for caregivers to review every day.",
    "Delayed intervention can lead to avoidable hospital visits or emergency care.",
  ], 70, 176, 540, 380, C.teal);
  bulletBlock(slide, "Why Traditional Monitoring Is Inefficient", [
    "Threshold-based alerts look at one value at a time and miss combined patterns.",
    "Doctors and caregivers cannot manually inspect every daily log for every patient.",
    "Paper records and simple apps do not rank which patient needs attention first.",
    "Traditional methods are mostly reactive instead of predictive.",
  ], 670, 176, 540, 380, C.blue);
}

// 4
{
  const slide = addSlide("Proposed Solution", 4);
  const steps = [
    ["1", "Collect", "Daily vitals, sleep, activity, symptoms, stress, and medicine logs"],
    ["2", "Prepare", "Clean missing values, aggregate daily records, and engineer risk signals"],
    ["3", "Predict", "Use ML model to estimate deterioration probability for next 24-72 hours"],
    ["4", "Alert", "Show low, medium, or high risk with reasons and recommended actions"],
  ];
  steps.forEach((s, i) => {
    const x = 80 + i * 292;
    addCard(slide, x, 198, 245, 245, { fill: i % 2 === 0 ? C.white : C.mint });
    slide.shapes.add({ geometry: "ellipse", position: { left: x + 22, top: 220, width: 48, height: 48 }, fill: C.teal, line: { width: 0, fill: C.teal } });
    addText(slide, s[0], x + 22, 228, 48, 34, { fontSize: 22, color: C.white, bold: true, align: "center" });
    addText(slide, s[1], x + 24, 292, 190, 34, { fontSize: 25, color: C.navy, bold: true, typeface: FONT.title });
    addText(slide, s[2], x + 24, 338, 190, 80, { fontSize: 18, color: C.ink });
  });
  addText(slide, "Benefits: early detection, better care decisions, fewer preventable emergencies, and clearer communication between patients and caregivers.", 120, 520, 1040, 58, {
    fontSize: 24,
    color: C.navy,
    bold: true,
    align: "center",
  });
}

// 5
{
  const slide = addSlide("Dataset Used", 5);
  bulletBlock(slide, "Dataset Source and Type", [
    "Current MVP uses locally generated synthetic health-event data.",
    "Data is structured tabular data stored as CSV files.",
    "Each row represents one patient event: vitals, sleep, medication, symptoms, activity, or stress.",
    "Processed data is converted into one model-ready patient-day record.",
  ], 70, 178, 520, 360, C.teal);
  bulletBlock(slide, "Why Synthetic Data Was Used", [
    "Real patient data is sensitive and requires privacy approvals.",
    "Synthetic data allows safe lab testing of the ML pipeline.",
    "It helps validate preprocessing, feature engineering, and model training before real deployment.",
  ], 650, 178, 560, 360, C.blue);
}

// 6
{
  const slide = addSlide("Main Dataset Features", 6);
  const headers = ["Feature Group", "Examples", "Purpose"];
  const rows = [
    ["Vital signs", "heart_rate, blood_glucose", "Detect physiological instability"],
    ["Lifestyle", "sleep_hours, steps, stress_level", "Capture daily behavior and strain"],
    ["Care adherence", "medication_taken", "Track missed medicines"],
    ["Symptoms", "symptom_severity", "Represent patient-reported condition"],
    ["Target", "deterioration_label", "Model outcome for risk prediction"],
  ];
  addCard(slide, 70, 178, 1140, 370);
  const col = [250, 410, 410];
  let x = 96;
  headers.forEach((h, i) => {
    addText(slide, h, x, 204, col[i], 32, { fontSize: 21, color: C.teal, bold: true });
    x += col[i];
  });
  rows.forEach((r, ri) => {
    const y = 258 + ri * 54;
    slide.shapes.add({ geometry: "rect", position: { left: 94, top: y - 9, width: 1088, height: 1 }, fill: C.line, line: { width: 0, fill: C.line } });
    let cx = 96;
    r.forEach((c, i) => {
      addText(slide, c, cx, y, col[i] - 18, 38, { fontSize: 19, color: i === 0 ? C.navy : C.ink, bold: i === 0 });
      cx += col[i];
    });
  });
}

// 7
{
  const slide = addSlide("Google Colab Work: Data Loading", 7);
  notebookPanel(slide, 70, 166, 1140, 430, "Step 1: load and inspect data",
`import pandas as pd
events = pd.read_csv("health_events.csv")
events.head()
events.info()
events.isna().sum()`,
  [
    "Loaded the raw health-event CSV into a pandas DataFrame.",
    "Checked columns, data types, sample rows, and missing values.",
    "Confirmed that the dataset contains vitals, lifestyle logs, symptoms, stress, and medication fields.",
  ]);
}

// 8
{
  const slide = addSlide("Google Colab Work: Cleaning and Features", 8);
  notebookPanel(slide, 70, 166, 1140, 430, "Step 2: preprocess and engineer features",
`events["timestamp"] = pd.to_datetime(events["timestamp"])
events["event_date"] = events["timestamp"].dt.date
features = build_daily_features(events)
features[["rolling_glucose_3d",
          "rolling_sleep_3d",
          "medication_missed_count"]].head()`,
  [
    "Converted timestamps into daily buckets for each patient.",
    "Created flags for high glucose, high stress, sleep debt, low activity, and high heart rate.",
    "Aggregated event-level data into daily ML rows and added rolling 3-day signals.",
  ]);
}

// 9
{
  const slide = addSlide("Google Colab Work: Model Testing", 9);
  notebookPanel(slide, 70, 166, 1140, 430, "Step 3: train and evaluate model",
`model = build_baseline_model()
X_train, X_test, y_train, y_test = train_test_split(
    X, y, test_size=0.2, stratify=y, random_state=42)
model.fit(X_train, y_train)
probs = model.predict_proba(X_test)[:, 1]
print(accuracy_score(y_test, model.predict(X_test)))
print(roc_auc_score(y_test, probs))`,
  [
    "Split the processed dataset into training and testing parts.",
    "Trained a StandardScaler plus Logistic Regression baseline model.",
    "Measured accuracy and ROC-AUC to test how well the model separates risk and non-risk days.",
  ]);
}

// 10
{
  const slide = addSlide("Data Cleaning Performed", 10);
  bulletBlock(slide, "Cleaning Steps", [
    "Converted timestamp values into a consistent date format.",
    "Grouped multiple patient events into daily records.",
    "Filled missing numeric values after aggregation so the model receives complete rows.",
    "Converted medication_taken into a clear medication_missed indicator.",
    "Kept the final processed dataset numeric and ready for scikit-learn.",
  ], 70, 178, 540, 384, C.teal);
  bulletBlock(slide, "Why It Matters", [
    "Reduces noise from event-level logging.",
    "Prevents model errors caused by missing or inconsistent fields.",
    "Creates one stable observation per patient per day.",
    "Improves reliability of training and testing.",
  ], 670, 178, 540, 384, C.coral);
}

// 11
{
  const slide = addSlide("Feature Engineering", 11);
  bulletBlock(slide, "Daily Aggregated Features", [
    "avg_heart_rate",
    "avg_glucose",
    "avg_sleep_hours",
    "total_steps",
    "avg_symptom_severity",
    "medication_missed_count",
    "log_count",
  ], 70, 178, 350, 384, C.teal);
  bulletBlock(slide, "Risk Flags", [
    "high_glucose_events",
    "high_stress_events",
    "sleep_debt_events",
    "low_activity_events",
    "high_hr_events",
  ], 465, 178, 350, 384, C.blue);
  bulletBlock(slide, "Temporal Signals", [
    "rolling_glucose_3d",
    "rolling_sleep_3d",
    "rolling_symptom_3d",
    "rolling_adherence_gap_3d",
    "These features add short-term memory without a complex sequence model.",
  ], 860, 178, 350, 384, C.coral);
}

// 12
{
  const slide = addSlide("Techniques and Models Used", 12);
  bulletBlock(slide, "Testing Techniques", [
    "Supervised binary classification.",
    "Stratified train-test split to keep class balance.",
    "StandardScaler to normalize feature ranges.",
    "Accuracy and ROC-AUC used for evaluation.",
    "Probability scores converted into risk bands.",
  ], 70, 178, 540, 384, C.teal);
  bulletBlock(slide, "Model Used", [
    "Baseline model: Logistic Regression.",
    "Chosen because it is fast, interpretable, and works well for tabular numeric data.",
    "It provides probability output, useful for low, medium, and high-risk alerts.",
    "Future comparison planned with XGBoost or LightGBM.",
  ], 670, 178, 540, 384, C.blue);
}

// 13
{
  const slide = addSlide("Results Obtained", 13);
  metric(slide, "Accuracy on current synthetic test split", "0.9802", 78, 190, C.teal);
  metric(slide, "ROC-AUC on current synthetic test split", "0.9992", 375, 190, C.blue);
  metric(slide, "Training rows", "403", 672, 190, C.coral);
  metric(slide, "Testing rows", "101", 969, 190, C.yellow);
  bulletBlock(slide, "Interpretation", [
    "The engineered synthetic risk signals are highly separable.",
    "The model can distinguish high-risk and low-risk patient-days in the current dataset.",
    "The high score is useful for validating the pipeline, but it must not be treated as real clinical performance.",
    "The next step is testing on noisier, privacy-approved real or semi-real patient data.",
  ], 150, 360, 980, 205, C.teal);
}

// 14
{
  const slide = addSlide("Model Strengths and Limitations", 14);
  bulletBlock(slide, "Strengths", [
    "Simple, interpretable baseline for academic explanation.",
    "Fast training and lightweight deployment.",
    "Probability output supports low, medium, and high risk bands.",
    "Feature engineering keeps medical meaning visible.",
    "Good benchmark before advanced models are tested.",
  ], 70, 178, 540, 384, C.teal);
  bulletBlock(slide, "Limitations", [
    "Current results are based on synthetic data.",
    "Logistic regression may miss nonlinear relationships.",
    "Short rolling windows do not fully model long patient history.",
    "Rule-based explanations are useful but not true model-attribution explanations.",
    "Clinical validation is required before real healthcare use.",
  ], 670, 178, 540, 384, C.coral);
}

// 15
{
  const slide = addSlide("Future Work by Next Semester", 15);
  const rows = [
    ["Data", "Collect more realistic anonymized or semi-synthetic patient logs"],
    ["Models", "Compare Logistic Regression with XGBoost and LightGBM"],
    ["Explainability", "Add SHAP-based feature contribution explanations"],
    ["Product", "Connect model scoring with dashboard and caregiver alerts"],
    ["Validation", "Test fairness, false alerts, and model stability across patient groups"],
  ];
  rows.forEach((r, i) => {
    const y = 175 + i * 78;
    addCard(slide, 95, y, 1090, 58, { fill: i % 2 ? C.white : C.mint });
    addText(slide, r[0], 120, y + 13, 170, 26, { fontSize: 21, color: C.teal, bold: true });
    addText(slide, r[1], 305, y + 13, 820, 26, { fontSize: 21, color: C.ink });
  });
  addText(slide, "Target: complete these improvements by the end of the next semester and produce a stronger model comparison report.", 120, 594, 1040, 42, {
    fontSize: 22,
    color: C.navy,
    bold: true,
    align: "center",
  });
}

// 16
{
  const slide = addSlide("Societal Impact", 16);
  bulletBlock(slide, "Positive Impact", [
    "Helps chronic-care patients receive attention before symptoms become severe.",
    "Supports caregivers with simple risk alerts and reason signals.",
    "Can reduce avoidable emergencies through earlier action.",
    "Improves care quality by turning daily logs into meaningful insights.",
  ], 70, 178, 540, 384, C.teal);
  bulletBlock(slide, "Responsible Use", [
    "Patient privacy and consent must be protected.",
    "The system should support doctors, not replace medical judgment.",
    "Alerts must be explainable to avoid confusion or panic.",
    "Model performance should be monitored for bias and false alarms.",
  ], 670, 178, 540, 384, C.blue);
}

// 17
{
  const slide = addSlide("Major Learning Outcomes", 17);
  bulletBlock(slide, "3 Key Lab Learnings", [
    "Data preprocessing and feature engineering strongly influence model performance.",
    "Simple baseline models are valuable because they are easy to test and explain.",
    "A machine learning project becomes useful only when predictions are connected to real decisions and actions.",
  ], 150, 195, 980, 260, C.teal);
  addText(slide, "Through the lab work, PulseGuard AI connected data mining, ML modeling, evaluation metrics, and product thinking into one healthcare-focused project.", 150, 500, 980, 64, {
    fontSize: 25,
    color: C.navy,
    bold: true,
    align: "center",
  });
}

// 18
{
  const slide = addSlide("Conclusion", 18);
  addText(slide, "PulseGuard AI shows how machine learning can transform routine patient logs into early risk signals for chronic-care monitoring.", 120, 180, 1040, 80, {
    fontSize: 34,
    color: C.navy,
    bold: true,
    align: "center",
    typeface: FONT.title,
  });
  bulletBlock(slide, "Final Takeaway", [
    "The current work builds a complete data science pipeline: data collection, cleaning, feature engineering, model training, testing, and explanation.",
    "The project is ready for next-semester improvements using stronger datasets, advanced models, explainability, and dashboard integration.",
  ], 180, 315, 920, 180, C.teal);
  addText(slide, "THANK YOU", 0, 570, W, 50, { fontSize: 38, color: C.teal, bold: true, align: "center", typeface: FONT.title });
}

const blob = await PresentationFile.exportPptx(ppt);
await blob.save(OUT);
console.log(OUT);
