import { Presentation, PresentationFile } from "@oai/artifact-tool";

const OUT = "C:/Users/hp_/Desktop/SHIVAM_MSC_I_PulseGuardAI_Final_18_Slide_Academic_Deck.pptx";

const W = 1280;
const H = 720;
const C = {
  navy: "#102033",
  ink: "#172033",
  muted: "#5B6B7A",
  teal: "#0F766E",
  aqua: "#0B9B8A",
  blue: "#2563EB",
  coral: "#E76F51",
  amber: "#F4B942",
  pale: "#F6FAFB",
  mint: "#E9F8F5",
  sky: "#D8F3F0",
  line: "#D6E4E8",
  white: "#FFFFFF",
  darkPanel: "#162033",
};
const FONT = { title: "Calibri", body: "Calibri", mono: "Consolas" };

const ppt = Presentation.create({ slideSize: { width: W, height: H } });

const metrics = [
  { model: "Logistic Regression", accuracy: 98.02, precision: 92.86, recall: 92.86, f1: 92.86, auc: 99.92, color: C.teal },
  { model: "Decision Tree", accuracy: 99.01, precision: 100.00, recall: 92.86, f1: 96.30, auc: 96.43, color: C.coral },
  { model: "Random Forest", accuracy: 98.02, precision: 100.00, recall: 85.71, f1: 92.31, auc: 100.00, color: C.blue },
  { model: "XGBoost", accuracy: 99.01, precision: 100.00, recall: 92.86, f1: 96.30, auc: 100.00, color: C.amber },
];

function addText(slide, text, left, top, width, height, opts = {}) {
  const s = slide.shapes.add({
    geometry: "rect",
    position: { left, top, width, height },
    fill: opts.fill ?? "#FFFFFF00",
    line: { width: 0, fill: "#FFFFFF00" },
  });
  s.text = text;
  s.text.typeface = opts.typeface ?? FONT.body;
  s.text.fontSize = opts.fontSize ?? 22;
  s.text.color = opts.color ?? C.ink;
  s.text.bold = opts.bold ?? false;
  s.text.alignment = opts.align ?? "left";
  s.text.verticalAlignment = opts.valign ?? "top";
  s.text.insets = opts.insets ?? { left: 6, right: 6, top: 4, bottom: 4 };
  s.text.autoFit = opts.autoFit ?? "shrinkText";
  return s;
}

function addCard(slide, left, top, width, height, opts = {}) {
  return slide.shapes.add({
    geometry: "roundRect",
    position: { left, top, width, height },
    fill: opts.fill ?? C.white,
    line: { width: opts.lineWidth ?? 1.2, fill: opts.line ?? C.line },
    adjustmentList: [{ name: "adj", formula: "val 8500" }],
  });
}

function addBg(slide) {
  slide.background.fill = C.pale;
  slide.shapes.add({
    geometry: "ellipse",
    position: { left: 1015, top: -110, width: 390, height: 390 },
    fill: C.sky,
    line: { width: 0, fill: C.sky },
  });
  slide.shapes.add({
    geometry: "ellipse",
    position: { left: 1110, top: 55, width: 90, height: 90 },
    fill: "#FFFFFF99",
    line: { width: 0, fill: "#FFFFFF00" },
  });
}

function addTitle(slide, title) {
  addText(slide, "PulseGuard AI | Machine Learning Project", 70, 28, 760, 28, {
    fontSize: 18,
    color: C.teal,
    bold: true,
  });
  addText(slide, title, 66, 60, 930, 72, {
    fontSize: 40,
    color: C.navy,
    bold: true,
    typeface: FONT.title,
  });
  slide.shapes.add({
    geometry: "rect",
    position: { left: 70, top: 132, width: 150, height: 5 },
    fill: C.aqua,
    line: { width: 0, fill: C.aqua },
  });
}

function addFooter(slide, n) {
  addText(slide, "PulseGuard AI: Predictive Chronic-Care Monitoring", 70, 674, 650, 24, {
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

function slideBase(title, n) {
  const slide = ppt.slides.add();
  addBg(slide);
  addTitle(slide, title);
  addFooter(slide, n);
  return slide;
}

function bulletBlock(slide, title, bullets, left, top, width, height, accent = C.teal) {
  addCard(slide, left, top, width, height);
  slide.shapes.add({
    geometry: "rect",
    position: { left, top, width: 8, height },
    fill: accent,
    line: { width: 0, fill: accent },
  });
  addText(slide, title, left + 26, top + 18, width - 48, 34, {
    fontSize: 24,
    color: C.navy,
    bold: true,
    typeface: FONT.title,
  });
  addText(slide, bullets.map((b) => `- ${b}`).join("\n"), left + 28, top + 62, width - 56, height - 78, {
    fontSize: 20,
    color: C.ink,
  });
}

function iconCircle(slide, label, left, top, fill = C.teal) {
  slide.shapes.add({ geometry: "ellipse", position: { left, top, width: 58, height: 58 }, fill, line: { width: 0, fill } });
  addText(slide, label, left, top + 11, 58, 32, { fontSize: 20, color: C.white, bold: true, align: "center" });
}

function connector(slide, x1, y1, x2, y2, color = C.teal) {
  slide.shapes.add({
    geometry: "rightArrow",
    position: { left: x1, top: y1 - 10, width: Math.max(24, x2 - x1), height: 20 },
    fill: color,
    line: { width: 0, fill: color },
  });
}

function processRow(slide, items, top, startNumber = 1) {
  items.forEach((item, i) => {
    const x = 80 + i * 285;
    addCard(slide, x, top, 225, 140, { fill: i % 2 ? C.white : C.mint });
    iconCircle(slide, String(startNumber + i), x + 18, top + 20, item.color ?? C.teal);
    addText(slide, item.title, x + 86, top + 18, 120, 30, { fontSize: 22, bold: true, color: C.navy, typeface: FONT.title });
    addText(slide, item.body, x + 24, top + 74, 177, 48, { fontSize: 17, color: C.ink });
    if (i < items.length - 1) connector(slide, x + 226, top + 70, x + 272, top + 70);
  });
}

function stepCard(slide, number, title, body, left, top, width = 235, height = 92, color = C.teal) {
  addCard(slide, left, top, width, height, { fill: C.white });
  iconCircle(slide, String(number), left + 16, top + 18, color);
  addText(slide, title, left + 84, top + 18, width - 104, 26, {
    fontSize: 19,
    color: C.navy,
    bold: true,
    typeface: FONT.title,
  });
  addText(slide, body, left + 84, top + 48, width - 104, 30, {
    fontSize: 15,
    color: C.ink,
  });
}

function verticalSteps(slide, items, left, top, width = 460, gap = 16) {
  items.forEach((item, i) => {
    const y = top + i * (92 + gap);
    stepCard(slide, i + 1, item.title, item.body, left, y, width, 92, item.color ?? C.teal);
    if (i < items.length - 1) {
      slide.shapes.add({
        geometry: "downArrow",
        position: { left: left + width / 2 - 9, top: y + 92, width: 18, height: gap + 2 },
        fill: C.teal,
        line: { width: 0, fill: C.teal },
      });
    }
  });
}

function table(slide, headers, rows, left, top, widths, rowH = 46) {
  const totalW = widths.reduce((a, b) => a + b, 0);
  addCard(slide, left, top, totalW, rowH * (rows.length + 1) + 28, { fill: C.white });
  let x = left + 18;
  headers.forEach((h, i) => {
    addText(slide, h, x, top + 16, widths[i] - 10, 28, { fontSize: 19, color: C.teal, bold: true });
    x += widths[i];
  });
  rows.forEach((r, ri) => {
    const y = top + 56 + ri * rowH;
    slide.shapes.add({ geometry: "rect", position: { left: left + 16, top: y - 8, width: totalW - 32, height: 1 }, fill: C.line, line: { width: 0, fill: C.line } });
    let cx = left + 18;
    r.forEach((c, i) => {
      addText(slide, c, cx, y, widths[i] - 12, rowH - 8, { fontSize: 17, color: i === 0 ? C.navy : C.ink, bold: i === 0 });
      cx += widths[i];
    });
  });
}

function notebookPanel(slide, left, top, width, height, title, code, notes) {
  addCard(slide, left, top, width, height, { fill: C.white, line: "#C8D7DD" });
  slide.shapes.add({
    geometry: "roundRect",
    position: { left: left + 18, top: top + 18, width: width - 36, height: height * 0.48 },
    fill: C.darkPanel,
    line: { width: 0, fill: C.darkPanel },
    adjustmentList: [{ name: "adj", formula: "val 6500" }],
  });
  addText(slide, title, left + 34, top + 30, width - 68, 26, { fontSize: 16, color: "#B6F3EA", bold: true });
  addText(slide, code, left + 34, top + 66, width - 68, height * 0.34, { fontSize: 14, color: C.white, typeface: FONT.mono });
  addText(slide, notes.map((n) => `- ${n}`).join("\n"), left + 28, top + height * 0.56, width - 56, height * 0.36, { fontSize: 18, color: C.ink });
}

function addVisualLabel(slide, text, left = 820, top = 616, width = 360) {
  addText(slide, `Visual: ${text}`, left, top, width, 34, {
    fontSize: 15,
    color: C.muted,
    align: "right",
  });
}

// 1. Title
{
  const slide = ppt.slides.add();
  slide.background.fill = C.navy;
  slide.shapes.add({ geometry: "ellipse", position: { left: 820, top: -130, width: 560, height: 560 }, fill: "#0B9B8A55", line: { width: 0, fill: "#0B9B8A55" } });
  slide.shapes.add({ geometry: "rect", position: { left: 80, top: 500, width: 620, height: 2 }, fill: "#B6F3EA", line: { width: 0, fill: "#B6F3EA" } });
  addText(slide, "PULSEGUARD AI", 74, 82, 760, 72, { fontSize: 54, color: C.white, bold: true, typeface: FONT.title });
  addText(slide, "Predictive Chronic-Care Monitoring", 80, 164, 800, 48, { fontSize: 32, color: "#D8F3F0", typeface: FONT.title });
  addText(slide, "Machine Learning / Data Science and Data Mining Project", 80, 250, 820, 38, { fontSize: 24, color: C.white, bold: true });
  addCard(slide, 80, 328, 610, 142, { fill: "#FFFFFF14", line: "#FFFFFF55" });
  addText(slide, "Class: MSc I\nStudent: Shivam\nRoll No.: 21\nSubject: ML Project", 108, 352, 555, 94, { fontSize: 21, color: C.white });
  addText(slide, "Clean healthcare dashboard theme with ECG-style monitoring motif.", 80, 540, 780, 38, { fontSize: 19, color: "#EAF7F5" });
  addText(slide, "01", 1170, 670, 50, 28, { fontSize: 16, color: "#B6F3EA", bold: true, align: "right" });
}

// 2
{
  const slide = slideBase("Project Overview", 2);
  bulletBlock(slide, "PulseGuard AI in Brief", [
    "ML-based chronic-care monitoring system.",
    "Predicts short-term health deterioration risk.",
    "Uses heart rate, glucose, sleep, stress, symptoms, activity, and medication adherence.",
    "Converts raw health logs into risk scores and alerts.",
    "Supports early detection and preventive healthcare.",
  ], 70, 176, 540, 370, C.teal);
  verticalSteps(slide, [
    { title: "Patient Data", body: "Daily health logs", color: C.teal },
    { title: "ML Model", body: "Risk prediction", color: C.blue },
    { title: "Risk Score", body: "Low / medium / high", color: C.coral },
    { title: "Alert", body: "Patient + caregiver action", color: C.amber },
  ], 700, 176, 410, 13);
  addVisualLabel(slide, "Patient Data -> ML Model -> Risk Score -> Alert");
}

// 3
{
  const slide = slideBase("Problem Statement", 3);
  bulletBlock(slide, "Real-World Healthcare Problem", [
    "Chronic disease patients need continuous health monitoring.",
    "Manual tracking is difficult and often incomplete.",
    "Warning signs may be missed when data is reviewed late.",
    "Delayed action can lead to emergency visits or hospitalization.",
    "Traditional systems are mostly reactive, not predictive.",
  ], 70, 178, 570, 360, C.teal);
  verticalSteps(slide, [
    { title: "Missed Logs", body: "Incomplete daily tracking", color: C.coral },
    { title: "Late Review", body: "Risk signs noticed late", color: C.amber },
    { title: "Health Risk", body: "Symptoms get worse", color: C.blue },
    { title: "Emergency", body: "Avoidable escalation", color: C.teal },
  ], 700, 178, 410, 13);
  addVisualLabel(slide, "Problem chain: missed logs to emergency care");
}

// 4
{
  const slide = slideBase("Motivation", 4);
  bulletBlock(slide, "Why This Project Was Chosen", [
    "Chronic illnesses such as diabetes and heart disease require regular monitoring.",
    "Many patients do not have constant medical supervision.",
    "Small changes in glucose, sleep, symptoms, and medication can indicate risk.",
    "Machine learning can detect combined patterns from multiple signals.",
    "The project connects healthcare, data science, and social benefit.",
  ], 70, 178, 600, 370, C.blue);
  addCard(slide, 735, 204, 395, 270, { fill: C.mint });
  addText(slide, "Healthcare + AI + Early Warning", 760, 228, 345, 36, { fontSize: 25, color: C.navy, bold: true, typeface: FONT.title, align: "center" });
  iconCircle(slide, "H", 790, 310, C.teal);
  iconCircle(slide, "AI", 900, 310, C.blue);
  iconCircle(slide, "!", 1010, 310, C.coral);
  connector(slide, 848, 339, 895, 339, C.teal);
  connector(slide, 958, 339, 1005, 339, C.teal);
  addText(slide, "Use data patterns to warn before risk becomes severe.", 780, 400, 315, 42, { fontSize: 20, color: C.ink, align: "center" });
  addVisualLabel(slide, "AI + healthcare + early warning illustration");
}

// 5
{
  const slide = slideBase("Dataset Overview", 5);
  bulletBlock(slide, "Source, Type, and Structure", [
    "Dataset: locally generated synthetic health-event dataset.",
    "Format: CSV structured tabular data.",
    "Each row represents one patient health event.",
    "Events include vitals, sleep, activity, symptoms, stress, and medication logs.",
    "Processed data converts event-level logs into daily patient-level records.",
  ], 70, 178, 540, 370, C.teal);
  table(slide, ["Raw Events", "Processed Daily Features"], [
    ["patient event rows", "patient-day rows"],
    ["timestamp + event type", "event_date + aggregates"],
    ["vitals / logs / symptoms", "model-ready numeric features"],
  ], 665, 206, [235, 315], 54);
  addVisualLabel(slide, "Sample table preview: raw to processed dataset");
}

// 6
{
  const slide = slideBase("Feature Description", 6);
  table(slide, ["Feature", "Type", "Purpose"], [
    ["heart_rate", "Numeric", "Patient heart rate value"],
    ["blood_glucose", "Numeric", "Glucose level reading"],
    ["sleep_hours", "Numeric", "Daily sleep duration"],
    ["steps", "Numeric", "Physical activity count"],
    ["symptom_severity", "Numeric", "Self-reported symptom score"],
    ["stress_level", "Numeric", "Stress score"],
    ["medication_taken", "Boolean", "Whether medicine was taken"],
    ["deterioration_label", "Target", "High-risk or non-risk class"],
  ], 90, 172, [260, 180, 650], 43);
  addVisualLabel(slide, "Feature | Type | Purpose table");
}

// 7
{
  const slide = slideBase("Google Colab Workflow", 7);
  processRow(slide, [
    { title: "Import", body: "pandas, sklearn, XGBoost", color: C.teal },
    { title: "Load", body: "Read health_events.csv", color: C.blue },
    { title: "Inspect", body: "Shape, columns, missing values", color: C.coral },
    { title: "Clean", body: "Dates and numeric features", color: C.amber },
  ], 180);
  processRow(slide, [
    { title: "Engineer", body: "Daily, rolling, risk flags", color: C.teal },
    { title: "Train", body: "Four ML models", color: C.blue },
    { title: "Evaluate", body: "Accuracy, F1, ROC-AUC", color: C.coral },
    { title: "Compare", body: "Select best model", color: C.amber },
  ], 390, 5);
  addVisualLabel(slide, "Numbered workflow from loading to model comparison");
}

// 8
{
  const slide = slideBase("Colab Screenshots Slide", 8);
  notebookPanel(slide, 70, 165, 540, 430, "Colab code blocks",
`events = pd.read_csv("health_events.csv")
events.info()
features = build_daily_features(events)
model.fit(X_train, y_train)
accuracy_score(y_test, predictions)`,
  [
    "Data loading block reads the CSV into a DataFrame.",
    "Inspection block checks shape, columns, missing values, and samples.",
    "Cleaning block handles timestamps, missing values, and transformations.",
  ]);
  bulletBlock(slide, "Code Block Explanation", [
    "Feature engineering creates daily aggregates, rolling values, and risk flags.",
    "Training block fits Logistic Regression, Decision Tree, Random Forest, and XGBoost.",
    "Evaluation block compares accuracy, precision, recall, F1-score, and ROC-AUC.",
  ], 670, 184, 540, 370, C.blue);
  addVisualLabel(slide, "Notebook-style screenshot panel with callouts");
}

// 9
{
  const slide = slideBase("Data Cleaning", 9);
  bulletBlock(slide, "Cleaning Steps", [
    "Converted timestamp values into standard date format.",
    "Grouped multiple health events into daily patient records.",
    "Filled missing numerical values after aggregation.",
    "Converted medication_taken into medication_missed.",
    "Removed non-model fields such as IDs and date columns from predictors.",
    "Prepared a clean numeric dataset for ML training.",
  ], 70, 178, 570, 382, C.teal);
  table(slide, ["Before", "After"], [
    ["Event-level logs", "Daily patient rows"],
    ["Mixed fields", "Numeric model features"],
    ["Raw timestamp", "Clean event_date"],
    ["medication_taken", "medication_missed"],
  ], 695, 210, [230, 260], 50);
  addVisualLabel(slide, "Before vs After cleaning table");
}

// 10
{
  const slide = slideBase("Feature Engineering", 10);
  bulletBlock(slide, "Engineered Features", [
    "Aggregated raw event logs into daily patient features.",
    "Created averages for heart rate, glucose, sleep, and symptom severity.",
    "Calculated total daily activity using steps.",
    "Created rolling 3-day glucose, sleep, symptom, and adherence features.",
    "Created risk flags for glucose, stress, sleep debt, low activity, and high heart rate.",
  ], 70, 178, 580, 380, C.teal);
  verticalSteps(slide, [
    { title: "Raw Logs", body: "Many health events", color: C.coral },
    { title: "Daily", body: "Patient-day rows", color: C.teal },
    { title: "Rolling", body: "3-day memory", color: C.blue },
    { title: "Flags", body: "Risk indicators", color: C.amber },
  ], 715, 178, 390, 13);
  addVisualLabel(slide, "Raw Logs -> Daily Aggregates -> Rolling Features -> Risk Flags");
}

// 11
{
  const slide = slideBase("Label Engineering", 11);
  bulletBlock(slide, "Target Creation Logic", [
    "Target variable: deterioration_label.",
    "The label represents whether a patient-day is high risk.",
    "A risk score is created from multiple instability signals.",
    "Patient-day is marked high risk if two or more conditions occur together.",
  ], 70, 178, 520, 320, C.teal);
  bulletBlock(slide, "Example Risk Conditions", [
    "symptom severity >= 6",
    "glucose >= 180",
    "sleep < 5.5 hours",
    "missed medication >= 1",
    "heart rate >= 100",
  ], 650, 178, 560, 320, C.coral);
  addText(slide, "Multiple warning signals combine into one supervised ML target.", 150, 545, 980, 40, { fontSize: 26, color: C.navy, bold: true, align: "center" });
  addVisualLabel(slide, "Multiple risk signals -> deterioration_label");
}

// 12
{
  const slide = slideBase("Models Used", 12);
  const models = [
    ["Logistic Regression", "Interpretable baseline model.", C.teal],
    ["Decision Tree", "Rule-based model with easy visualization.", C.coral],
    ["Random Forest", "Ensemble of trees for better stability.", C.blue],
    ["XGBoost", "Boosting model suitable for tabular data.", C.amber],
  ];
  models.forEach((m, i) => {
    const x = 80 + i * 292;
    addCard(slide, x, 200, 245, 250, { fill: i % 2 ? C.white : C.mint });
    iconCircle(slide, String(i + 1), x + 22, 224, m[2]);
    addText(slide, m[0], x + 24, 302, 195, 58, { fontSize: 24, color: C.navy, bold: true, typeface: FONT.title, align: "center" });
    addText(slide, m[1], x + 28, 378, 188, 48, { fontSize: 18, color: C.ink, align: "center" });
  });
  addText(slide, "All models were compared to identify the best risk predictor.", 170, 525, 940, 38, { fontSize: 24, color: C.navy, bold: true, align: "center" });
  addVisualLabel(slide, "Four model cards with descriptions");
}

// 13
{
  const slide = slideBase("Model Training Process", 13);
  bulletBlock(slide, "Training Setup", [
    "Features and target variable were separated.",
    "Dataset split into 80% training and 20% testing.",
    "Stratification preserved class balance.",
    "StandardScaler applied for Logistic Regression.",
    "All models were evaluated on the same test set.",
  ], 70, 178, 540, 370, C.teal);
  bulletBlock(slide, "Evaluation Metrics", [
    "Accuracy",
    "Precision",
    "Recall",
    "F1-score",
    "ROC-AUC",
  ], 670, 178, 540, 370, C.blue);
  addVisualLabel(slide, "Dataset -> train/test split -> model evaluation");
}

// 14
{
  const slide = slideBase("Model Comparison", 14);
  addCard(slide, 62, 160, 628, 430, { fill: C.white });
  const chart = slide.charts.add("bar");
  chart.position = { left: 82, top: 190, width: 586, height: 350 };
  chart.title = "Accuracy vs Models";
  chart.categories = metrics.map((m) => m.model);
  const s = chart.series.add("Accuracy (%)");
  s.values = metrics.map((m) => m.accuracy);
  s.categories = chart.categories;
  chart.hasLegend = false;
  chart.barOptions.direction = "column";
  chart.dataLabels.showValue = true;
  chart.dataLabels.position = "outEnd";

  table(slide, ["Model", "Acc.", "Prec.", "Recall", "F1", "AUC"], metrics.map((m) => [
    m.model,
    `${m.accuracy.toFixed(1)}%`,
    m.precision === 100 ? "100%" : `${m.precision.toFixed(1)}%`,
    `${m.recall.toFixed(1)}%`,
    `${m.f1.toFixed(1)}%`,
    m.auc === 100 ? "100%" : `${m.auc.toFixed(1)}%`,
  ]), 704, 170, [154, 66, 66, 70, 78, 70], 43);
  bulletBlock(slide, "Key Comparison", [
    "Decision Tree and XGBoost achieved the highest accuracy.",
    "XGBoost has stronger ROC-AUC and is the best advanced-model choice.",
    "Logistic Regression remains useful as an interpretable baseline.",
  ], 704, 455, 506, 148, C.teal);
  addVisualLabel(slide, "Bar graph: Accuracy vs Models", 790, 622, 390);
}

// 15
{
  const slide = slideBase("Results & Insights", 15);
  bulletBlock(slide, "Best Model Interpretation", [
    "Best model choice: XGBoost.",
    "XGBoost achieved 99.01% accuracy and 100.00% ROC-AUC on the current test split.",
    "It captures nonlinear relationships between patient health signals.",
    "Key risk indicators include glucose, sleep, symptoms, medication adherence, and heart rate.",
    "Combined health signals are more useful than single threshold checks.",
    "Model output can support low, medium, and high-risk alerts.",
  ], 70, 178, 600, 390, C.teal);
  addCard(slide, 735, 200, 380, 250, { fill: C.white });
  addText(slide, "Risk Score Dashboard", 768, 222, 320, 30, { fontSize: 24, color: C.navy, bold: true, typeface: FONT.title, align: "center" });
  [["Low", C.teal, 20], ["Medium", C.amber, 45], ["High", C.coral, 78]].forEach((r, i) => {
    const y = 282 + i * 48;
    addText(slide, r[0], 770, y, 100, 28, { fontSize: 18, color: C.ink, bold: true });
    slide.shapes.add({ geometry: "rect", position: { left: 880, top: y + 7, width: 180, height: 14 }, fill: "#E6EEF0", line: { width: 0, fill: "#E6EEF0" } });
    slide.shapes.add({ geometry: "rect", position: { left: 880, top: y + 7, width: r[2] * 2.2, height: 14 }, fill: r[1], line: { width: 0, fill: r[1] } });
  });
  addVisualLabel(slide, "Risk-score dashboard mockup with alert bands");
}

// 16
{
  const slide = slideBase("Strengths & Limitations", 16);
  bulletBlock(slide, "Strengths", [
    "Complete ML pipeline from raw data to prediction.",
    "Uses meaningful healthcare-related features.",
    "Compares multiple ML models.",
    "Includes interpretable risk signals.",
    "Useful for early warning and caregiver support.",
  ], 70, 178, 540, 385, C.teal);
  bulletBlock(slide, "Limitations", [
    "Dataset is synthetic, not real clinical data.",
    "Results may be lower on noisy real-world data.",
    "Clinical validation is required before real healthcare use.",
    "Current model does not replace medical diagnosis.",
    "More explainability and fairness testing are needed.",
  ], 670, 178, 540, 385, C.coral);
  addVisualLabel(slide, "Two-column strengths vs limitations layout");
}

// 17
{
  const slide = slideBase("Future Work", 17);
  const roadmap = [
    ["Real Data", "Collect anonymized real-world patient data.", C.teal],
    ["Advanced Models", "Test larger datasets and time-series methods.", C.blue],
    ["Explainability", "Add SHAP feature contribution reasoning.", C.coral],
    ["Deployment", "Build dashboard, alerts, and web/mobile prototype.", C.amber],
  ];
  roadmap.forEach((r, i) => {
    const x = 105 + i * 280;
    addCard(slide, x, 210, 220, 235, { fill: i % 2 ? C.white : C.mint });
    iconCircle(slide, String(i + 1), x + 78, 235, r[2]);
    addText(slide, r[0], x + 22, 310, 176, 34, { fontSize: 23, color: C.navy, bold: true, typeface: FONT.title, align: "center" });
    addText(slide, r[1], x + 24, 365, 170, 54, { fontSize: 17, color: C.ink, align: "center" });
    if (i < roadmap.length - 1) connector(slide, x + 220, 328, x + 268, 328, C.teal);
  });
  addText(slide, "Next semester scope: move from a strong academic prototype toward real-data validation and usable deployment.", 140, 525, 1000, 44, { fontSize: 23, color: C.navy, bold: true, align: "center" });
  addVisualLabel(slide, "Timeline: real data -> advanced models -> explainability -> deployment");
}

// 18
{
  const slide = slideBase("Societal Impact & Learning Outcomes", 18);
  bulletBlock(slide, "Societal Impact", [
    "Supports early detection of chronic-care deterioration.",
    "Helps patients and caregivers take timely action.",
    "May reduce avoidable hospital visits.",
    "Encourages preventive healthcare.",
    "Can support remote and underserved patients.",
  ], 70, 178, 540, 360, C.teal);
  bulletBlock(slide, "3 Key Learning Outcomes", [
    "Learned how to clean and engineer healthcare data.",
    "Learned how to train and compare multiple ML models.",
    "Learned how ML predictions can support real-world decision-making.",
  ], 670, 178, 540, 360, C.blue);
  addText(slide, "THANK YOU", 0, 590, W, 48, { fontSize: 38, color: C.teal, bold: true, align: "center", typeface: FONT.title });
  addVisualLabel(slide, "Patient safety, caregiver support, early alerts, learning outcomes");
}

const blob = await PresentationFile.exportPptx(ppt);
await blob.save(OUT);
console.log(OUT);
