"use client";

import results from "./data/results.json";
import {
  LineChart, Line, BarChart, Bar, ComposedChart,
  XAxis, YAxis, CartesianGrid, Tooltip, Legend,
  ResponsiveContainer, Cell, ReferenceLine,
} from "recharts";
import { useState } from "react";

// ── PALETTE ──────────────────────────────────────────────────
const RED    = "#FF3A5C";
const ORANGE = "#FF8C42";
const TEAL   = "#00C9A7";
const BLUE   = "#4C9BE8";
const PURPLE = "#9B72CF";
const MUTED  = "#44445A";
const MUTED2 = "#7A7A99";
const BG     = "#080810";
const PANEL  = "#0F0F1C";
const CARD   = "#141426";
const BORDER = "#1E1E35";
const WHITE  = "#E8E8FF";

const SECTION_COLORS = [RED, ORANGE, TEAL, BLUE, PURPLE];

// ── SHARED TOOLTIP ────────────────────────────────────────────
const DarkTip = ({ active, payload, label }: any) => {
  if (!active || !payload?.length) return null;
  return (
    <div style={{ background: "#1A1A30", border: `1px solid ${BORDER}`, borderRadius: 8, padding: "10px 14px", fontSize: 12 }}>
      {label && <p style={{ color: MUTED2, margin: "0 0 6px" }}>{label}</p>}
      {payload.map((p: any) => (
        <p key={p.name} style={{ color: p.color ?? WHITE, margin: "2px 0" }}>
          <span style={{ color: MUTED2 }}>{p.name}: </span>{typeof p.value === "number" ? p.value.toFixed(3) : p.value}
        </p>
      ))}
    </div>
  );
};

// ── METRIC CARD ───────────────────────────────────────────────
function MetricCard({ label, value, sub, accent, large }: { label: string; value: string; sub?: string; accent: string; large?: boolean }) {
  return (
    <div style={{ background: CARD, border: `1px solid ${BORDER}`, borderRadius: 12, padding: "18px 20px", position: "relative", overflow: "hidden" }}>
      <div style={{ position: "absolute", inset: 0, background: `radial-gradient(circle at top left, ${accent}12 0%, transparent 60%)`, pointerEvents: "none" }} />
      <p style={{ color: MUTED2, fontSize: 10, letterSpacing: "0.1em", textTransform: "uppercase", margin: "0 0 6px" }}>{label}</p>
      <p style={{ color: WHITE, fontSize: large ? 30 : 24, fontWeight: 800, margin: "0 0 4px", lineHeight: 1, fontVariantNumeric: "tabular-nums" }}>{value}</p>
      {sub && <p style={{ color: MUTED2, fontSize: 11, margin: 0 }}>{sub}</p>}
      <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, height: 2, background: `linear-gradient(90deg, ${accent}, transparent)` }} />
    </div>
  );
}

// ── CHART CARD ────────────────────────────────────────────────
function ChartCard({ title, badge, children, cols }: { title: string; badge?: string; children: React.ReactNode; cols?: string }) {
  return (
    <div style={{ background: PANEL, border: `1px solid ${BORDER}`, borderRadius: 12, padding: "20px 22px", gridColumn: cols }}>
      <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 18 }}>
        <p style={{ color: WHITE, fontSize: 13, fontWeight: 600, margin: 0, letterSpacing: "0.03em" }}>{title}</p>
        {badge && <span style={{ background: `${TEAL}22`, border: `1px solid ${TEAL}55`, borderRadius: 4, padding: "1px 8px", fontSize: 10, color: TEAL }}>{badge}</span>}
      </div>
      {children}
    </div>
  );
}

// ── SECTION HEADER ────────────────────────────────────────────
function SectionHeader({ n, title, sub }: { n: number; title: string; sub: string }) {
  const accent = SECTION_COLORS[(n - 1) % SECTION_COLORS.length];
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 14, margin: "36px 0 16px" }}>
      <div style={{ width: 32, height: 32, borderRadius: 8, background: `${accent}22`, border: `1px solid ${accent}55`, display: "flex", alignItems: "center", justifyContent: "center", color: accent, fontSize: 13, fontWeight: 800 }}>{n}</div>
      <div>
        <p style={{ color: WHITE, fontSize: 15, fontWeight: 700, margin: 0 }}>{title}</p>
        <p style={{ color: MUTED2, fontSize: 12, margin: 0 }}>{sub}</p>
      </div>
    </div>
  );
}

// ── MAIN PAGE ─────────────────────────────────────────────────
export default function Dashboard() {
  const { metrics, cvComparison, rocCurve, prCurve, featureImportance,
          contractChurn, inetChurn, tenureChurn, chargesHistogram, confusionMatrix } = results;
  const [activeTab, setActiveTab] = useState<"roc" | "pr">("roc");

  const { tn, fp, fn, tp } = confusionMatrix;
  const cmTotal = tn + fp + fn + tp;

  const cvColors: Record<string, string> = {
    "Logistic Regression": BLUE,
    "Random Forest": ORANGE,
    "Gradient Boosting": RED,
  };

  return (
    <div style={{ minHeight: "100vh", background: BG, color: WHITE, fontFamily: "'Helvetica Neue', Arial, sans-serif" }}>

      {/* ── HEADER ── */}
      <header style={{ borderBottom: `1px solid ${BORDER}`, padding: "0 40px", display: "flex", alignItems: "center", justifyContent: "space-between", height: 60, background: BG, position: "sticky", top: 0, zIndex: 100 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <div style={{ width: 28, height: 28, borderRadius: 6, background: `linear-gradient(135deg, ${RED}, ${PURPLE})`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 12, fontWeight: 900 }}>⟳</div>
          <span style={{ fontWeight: 700, fontSize: 14, color: WHITE }}>Churn Predictor</span>
          <span style={{ color: BORDER, fontSize: 18 }}>|</span>
          <span style={{ color: MUTED2, fontSize: 12 }}>Telecommunications Customer Attrition · ML Dashboard</span>
        </div>
        <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
          <span style={{ background: `${TEAL}18`, border: `1px solid ${TEAL}44`, borderRadius: 6, padding: "3px 10px", fontSize: 11, color: TEAL }}>Gradient Boosting</span>
          <span style={{ background: `${PURPLE}18`, border: `1px solid ${PURPLE}44`, borderRadius: 6, padding: "3px 10px", fontSize: 11, color: PURPLE }}>AUC {metrics.auc.toFixed(3)}</span>
        </div>
      </header>

      <main style={{ padding: "28px 40px", maxWidth: 1380, margin: "0 auto" }}>

        {/* ── HERO TITLE ── */}
        <div style={{ marginBottom: 8 }}>
          <h1 style={{ fontSize: 28, fontWeight: 900, margin: "0 0 6px", letterSpacing: "-0.8px", background: `linear-gradient(90deg, ${WHITE}, ${PURPLE})`, WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
            Telecommunications Churn Prediction
          </h1>
          <p style={{ color: MUTED2, fontSize: 13, margin: 0 }}>
            {metrics.totalCustomers.toLocaleString()} synthetic customers · {metrics.churnRate}% churn rate · 3-model comparison · Feature importance analysis
          </p>
        </div>

        {/* ── SECTION 1: KPIs ── */}
        <SectionHeader n={1} title="Model Performance Metrics" sub="Evaluated on 20% held-out test set" />
        <div style={{ display: "grid", gridTemplateColumns: "repeat(6, 1fr)", gap: 12, marginBottom: 4 }}>
          <MetricCard label="AUC-ROC" value={metrics.auc.toFixed(3)} sub="Test set" accent={RED} large />
          <MetricCard label="Avg Precision" value={metrics.avgPrecision.toFixed(3)} sub="PR curve" accent={PURPLE} />
          <MetricCard label="Precision" value={`${(metrics.precision*100).toFixed(1)}%`} sub="Churned class" accent={ORANGE} />
          <MetricCard label="Recall" value={`${(metrics.recall*100).toFixed(1)}%`} sub="Churned class" accent={TEAL} />
          <MetricCard label="F1 Score" value={metrics.f1.toFixed(3)} sub="Harmonic mean" accent={BLUE} />
          <MetricCard label="Accuracy" value={`${(metrics.accuracy*100).toFixed(1)}%`} sub="Overall" accent={MUTED2} />
        </div>

        {/* ── SECTION 2: CURVES + CM ── */}
        <SectionHeader n={2} title="Evaluation Curves & Confusion Matrix" sub="ROC · Precision-Recall · Prediction breakdown" />
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 14 }}>

          {/* ROC / PR toggle */}
          <ChartCard title={activeTab === "roc" ? "ROC Curve" : "Precision-Recall Curve"}>
            <div style={{ display: "flex", gap: 6, marginBottom: 14 }}>
              {(["roc","pr"] as const).map(t => (
                <button key={t} onClick={() => setActiveTab(t)} style={{ background: activeTab === t ? `${RED}22` : "transparent", border: `1px solid ${activeTab === t ? RED : BORDER}`, borderRadius: 6, padding: "3px 12px", color: activeTab === t ? RED : MUTED2, fontSize: 11, cursor: "pointer", fontWeight: 600 }}>
                  {t === "roc" ? "ROC" : "PR"}
                </button>
              ))}
            </div>
            <ResponsiveContainer width="100%" height={210}>
              <ComposedChart data={(activeTab === "roc" ? rocCurve : prCurve) as any[]}>
                <CartesianGrid strokeDasharray="3 3" stroke={BORDER} />
                {activeTab === "roc" ? (
                  <>
                    <XAxis dataKey="fpr" tick={{ fill: MUTED2, fontSize: 10 }} tickFormatter={v => v.toFixed(1)} axisLine={{ stroke: BORDER }} tickLine={false} label={{ value: "FPR", position: "insideBottom", offset: -2, fill: MUTED2, fontSize: 10 }} />
                    <YAxis tick={{ fill: MUTED2, fontSize: 10 }} axisLine={false} tickLine={false} label={{ value: "TPR", angle: -90, position: "insideLeft", fill: MUTED2, fontSize: 10 }} />
                    <Line dataKey="tpr" stroke={RED} dot={false} strokeWidth={2.5} />
                    <ReferenceLine segment={[{x:0,y:0},{x:1,y:1}]} stroke={MUTED} strokeDasharray="4 4" />
                  </>
                ) : (
                  <>
                    <XAxis dataKey="recall" tick={{ fill: MUTED2, fontSize: 10 }} tickFormatter={v => v.toFixed(1)} axisLine={{ stroke: BORDER }} tickLine={false} label={{ value: "Recall", position: "insideBottom", offset: -2, fill: MUTED2, fontSize: 10 }} />
                    <YAxis tick={{ fill: MUTED2, fontSize: 10 }} axisLine={false} tickLine={false} label={{ value: "Precision", angle: -90, position: "insideLeft", fill: MUTED2, fontSize: 10 }} />
                    <Line dataKey="precision" stroke={ORANGE} dot={false} strokeWidth={2.5} />
                    <ReferenceLine y={metrics.churnRate/100} stroke={MUTED} strokeDasharray="4 4" />
                  </>
                )}
                <Tooltip content={<DarkTip />} />
              </ComposedChart>
            </ResponsiveContainer>
          </ChartCard>

          {/* Model comparison */}
          <ChartCard title="Model Comparison" badge="5-fold CV">
            <ResponsiveContainer width="100%" height={240}>
              <BarChart data={cvComparison} layout="vertical" margin={{ left: 20 }}>
                <CartesianGrid strokeDasharray="3 3" stroke={BORDER} horizontal={false} />
                <XAxis type="number" domain={[0.65, 0.90]} tick={{ fill: MUTED2, fontSize: 10 }} tickFormatter={v => v.toFixed(2)} axisLine={false} tickLine={false} />
                <YAxis dataKey="model" type="category" tick={{ fill: MUTED2, fontSize: 10 }} axisLine={false} tickLine={false} width={130} />
                <Tooltip content={<DarkTip />} />
                <Bar dataKey="auc" radius={[0,4,4,0]} label={{ position: "right", fill: MUTED2, fontSize: 10, formatter: (v: any) => Number(v).toFixed(3) }}>
                  {cvComparison.map((entry, i) => (
                    <Cell key={i} fill={cvColors[entry.model] ?? BLUE} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </ChartCard>

          {/* Confusion Matrix */}
          <ChartCard title="Confusion Matrix" badge="Test set">
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8, marginTop: 8 }}>
              {[
                { label: "True Negative", value: tn, color: TEAL,   sub: "Correctly retained" },
                { label: "False Positive", value: fp, color: ORANGE, sub: "Wrongly flagged" },
                { label: "False Negative", value: fn, color: RED,    sub: "Missed churns" },
                { label: "True Positive",  value: tp, color: BLUE,   sub: "Caught churns" },
              ].map(({ label, value, color, sub }) => (
                <div key={label} style={{ background: `${color}14`, border: `1px solid ${color}33`, borderRadius: 10, padding: "14px 16px" }}>
                  <p style={{ color, fontSize: 26, fontWeight: 800, margin: "0 0 2px", lineHeight: 1 }}>{value}</p>
                  <p style={{ color: WHITE, fontSize: 11, fontWeight: 600, margin: "0 0 2px" }}>{label}</p>
                  <p style={{ color: MUTED2, fontSize: 10, margin: 0 }}>{((value/cmTotal)*100).toFixed(1)}% · {sub}</p>
                </div>
              ))}
            </div>
          </ChartCard>
        </div>

        {/* ── SECTION 3: FEATURE IMPORTANCE ── */}
        <SectionHeader n={3} title="Feature Importance" sub="Top 15 drivers of churn — Gradient Boosting" />
        <ChartCard title="What drives churn the most?">
          <ResponsiveContainer width="100%" height={320}>
            <BarChart data={[...featureImportance].reverse()} layout="vertical" margin={{ left: 30 }}>
              <CartesianGrid strokeDasharray="3 3" stroke={BORDER} horizontal={false} />
              <XAxis type="number" tick={{ fill: MUTED2, fontSize: 10 }} tickFormatter={v => v.toFixed(3)} axisLine={false} tickLine={false} />
              <YAxis dataKey="feature" type="category" tick={{ fill: MUTED2, fontSize: 10 }} axisLine={false} tickLine={false} width={170} />
              <Tooltip content={<DarkTip />} />
              <Bar dataKey="importance" radius={[0, 4, 4, 0]}>
                {[...featureImportance].reverse().map((_, i) => {
                  const total = featureImportance.length;
                  const rev = total - 1 - i;
                  const c = rev === 0 ? RED : rev === 1 ? ORANGE : rev === 2 ? PURPLE : "#1E2240";
                  return <Cell key={i} fill={c} />;
                })}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </ChartCard>

        {/* ── SECTION 4: EDA ── */}
        <SectionHeader n={4} title="Exploratory Data Analysis" sub="Churn patterns by contract, service, tenure, charges" />
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14, marginBottom: 14 }}>

          <ChartCard title="Churn Rate by Contract Type">
            <ResponsiveContainer width="100%" height={200}>
              <BarChart data={contractChurn}>
                <CartesianGrid strokeDasharray="3 3" stroke={BORDER} />
                <XAxis dataKey="name" tick={{ fill: MUTED2, fontSize: 10 }} axisLine={{ stroke: BORDER }} tickLine={false} />
                <YAxis tick={{ fill: MUTED2, fontSize: 10 }} tickFormatter={v => `${v}%`} axisLine={false} tickLine={false} />
                <Tooltip content={<DarkTip />} />
                <Bar dataKey="churnRate" radius={[4,4,0,0]} label={{ position: "top", fill: MUTED2, fontSize: 9, formatter: (v: any) => `${v}%` }}>
                  {contractChurn.map((_, i) => <Cell key={i} fill={[RED, ORANGE, TEAL][i]} />)}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </ChartCard>

          <ChartCard title="Churn Rate by Internet Service">
            <ResponsiveContainer width="100%" height={200}>
              <BarChart data={inetChurn}>
                <CartesianGrid strokeDasharray="3 3" stroke={BORDER} />
                <XAxis dataKey="name" tick={{ fill: MUTED2, fontSize: 10 }} axisLine={{ stroke: BORDER }} tickLine={false} />
                <YAxis tick={{ fill: MUTED2, fontSize: 10 }} tickFormatter={v => `${v}%`} axisLine={false} tickLine={false} />
                <Tooltip content={<DarkTip />} />
                <Bar dataKey="churnRate" radius={[4,4,0,0]} label={{ position: "top", fill: MUTED2, fontSize: 9, formatter: (v: any) => `${v}%` }}>
                  {inetChurn.map((_, i) => <Cell key={i} fill={[RED, ORANGE, TEAL][i]} />)}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </ChartCard>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
          <ChartCard title="Churn Rate by Customer Tenure">
            <ResponsiveContainer width="100%" height={200}>
              <BarChart data={tenureChurn}>
                <CartesianGrid strokeDasharray="3 3" stroke={BORDER} />
                <XAxis dataKey="bucket" tick={{ fill: MUTED2, fontSize: 10 }} axisLine={{ stroke: BORDER }} tickLine={false} label={{ value: "Months", position: "insideBottom", offset: -2, fill: MUTED2, fontSize: 10 }} />
                <YAxis tick={{ fill: MUTED2, fontSize: 10 }} tickFormatter={v => `${v}%`} axisLine={false} tickLine={false} />
                <Tooltip content={<DarkTip />} />
                <Bar dataKey="churnRate" radius={[4,4,0,0]}>
                  {tenureChurn.map((entry, i) => <Cell key={i} fill={entry.churnRate > 40 ? RED : entry.churnRate > 25 ? ORANGE : TEAL} />)}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </ChartCard>

          <ChartCard title="Monthly Charges Distribution by Churn">
            <ResponsiveContainer width="100%" height={200}>
              <BarChart data={chargesHistogram} barGap={1}>
                <CartesianGrid strokeDasharray="3 3" stroke={BORDER} />
                <XAxis dataKey="range" tick={{ fill: MUTED2, fontSize: 8 }} axisLine={{ stroke: BORDER }} tickLine={false} interval={2} />
                <YAxis tick={{ fill: MUTED2, fontSize: 10 }} axisLine={false} tickLine={false} />
                <Tooltip content={<DarkTip />} />
                <Legend wrapperStyle={{ color: MUTED2, fontSize: 11 }} />
                <Bar dataKey="retained" fill={TEAL} stackId="a" name="Retained" />
                <Bar dataKey="churned"  fill={RED}  stackId="a" name="Churned" radius={[2,2,0,0]} />
              </BarChart>
            </ResponsiveContainer>
          </ChartCard>
        </div>

        {/* ── FOOTER ── */}
        <div style={{ marginTop: 40, paddingTop: 20, borderTop: `1px solid ${BORDER}`, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <p style={{ color: MUTED2, fontSize: 12, margin: 0 }}>
            Built by <span style={{ color: WHITE }}>Matteo Aslam</span> · Data & Business Analyst · Microsoft PL-300
          </p>
          <div style={{ display: "flex", gap: 16 }}>
            <a href="https://www.linkedin.com/in/matteo-aslam-1a71871b9" target="_blank" style={{ color: MUTED2, fontSize: 12, textDecoration: "none" }}>LinkedIn ↗</a>
            <a href="https://github.com/slammista" target="_blank" style={{ color: MUTED2, fontSize: 12, textDecoration: "none" }}>GitHub ↗</a>
          </div>
        </div>
      </main>
    </div>
  );
}
