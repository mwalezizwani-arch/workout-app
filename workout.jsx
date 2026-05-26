import { useState } from "react";

// ─── PROGRESSIVE OVERLOAD MODEL ──────────────────────────────────────────────
// Double Progression: hit top of rep range for ALL sets → increase weight next session
// Deload: every 4th week, drop volume by ~40% (fewer sets, same weight) to recover

const WEEKS = 12;

const pushupProgression = [
  { phase: 1, name: "Wall Push-Up", duration: "Weeks 1–2", sets: "3", reps: "12–15", rest: "60s", wristAngle: "~70° from vertical — minimal load", cue: "Stand arm's length from wall. Hands at shoulder width & height. Keep body straight. Lower chest to wall, press back. Move feet slightly further each session as it gets easy.", unlock: "3×15 with zero wrist discomfort on both days", color: "#4ECDC4" },
  { phase: 2, name: "Incline Push-Up (High)", duration: "Weeks 3–4", sets: "3", reps: "10–12", rest: "60s", wristAngle: "~45° — moderate load", cue: "Hands on a kitchen counter or sturdy table. Body straight from head to heels. Lower chest toward surface, elbows at ~45°. Big jump from the wall — take it slow.", unlock: "3×12 pain-free across both sessions", color: "#F7B731" },
  { phase: 3, name: "Incline Push-Up (Low)", duration: "Weeks 5–6", sets: "3", reps: "10–12", rest: "75s", wristAngle: "~25° — significant load", cue: "Hands on a low bench, sofa arm, or sturdy chair. Focus on wrist position — fingers spread wide, press through all five fingers.", unlock: "3×12 pain-free, wrist feels stable throughout", color: "#FC5C65" },
  { phase: 4, name: "Knee Push-Up", duration: "Weeks 7–8", sets: "3", reps: "10–15", rest: "75s", wristAngle: "90° — ~60% of body weight", cue: "Knees on floor, hands slightly wider than shoulders. Body straight from knees to head — don't let hips sag. First full wrist extension movement — go slowly.", unlock: "3×15 with zero pain or discomfort", color: "#A55EEA" },
  { phase: 5, name: "Full Push-Up", duration: "Weeks 9–12", sets: "3–4", reps: "8–12", rest: "90s", wristAngle: "90° — full body weight", cue: "Toes and hands. Brace core and glutes. Lower until chest nearly touches floor. Press back explosively. If wrist protests, drop back to Phase 4.", unlock: "You're there. Add reps, sets, or elevate feet over time.", color: "#26de81" },
];

// Each exercise has: startWeight, increment (kg per progression), repRange, sets, restSecs
const plan = {
  days: [
    {
      id: "A", label: "Day 1", name: "Upper A", focus: "Push + Biceps", accent: "#4ECDC4", tag: "MON",
      note: "Push-up variation first. Use whichever phase you're on — it's your primary chest movement.",
      exercises: [
        { name: "Push-Up Progression", isPushup: true, sets: 3, repRange: [8,15], restSecs: 90, startWeight: 0, increment: 0, unit: "BW", note: "See Push-Up tab for your current phase." },
        { name: "Dumbbell Floor Press", sets: 3, repRange: [10,12], restSecs: 90, startWeight: 10, increment: 2, unit: "kg", note: "Neutral wrist grip — elbows at 45°. When you hit 3×12, add 2kg next session." },
        { name: "Dumbbell Overhead Press", sets: 3, repRange: [10,12], restSecs: 90, startWeight: 10, increment: 2, unit: "kg", note: "Press in slight forward arc. Lower to ear level. Add 2kg once you hit 3×12." },
        { name: "Dumbbell Lateral Raise", sets: 3, repRange: [12,15], restSecs: 60, startWeight: 6, increment: 1, unit: "kg", note: "Lead with elbows. Slow, controlled. Add 1kg when 3×15 feels easy." },
        { name: "Barbell Curl", sets: 3, repRange: [10,12], restSecs: 75, startWeight: 10, increment: 2.5, unit: "kg", note: "Close grip, wrist neutral. 3-second lowering phase. +2.5kg when you hit 3×12." },
        { name: "Dumbbell Hammer Curl", sets: 3, repRange: [10,12], restSecs: 75, startWeight: 10, increment: 2, unit: "kg", note: "Thumb-up, zero rotation. +2kg when you hit 3×12 consistently." },
      ],
    },
    {
      id: "B", label: "Day 2", name: "Lower A", focus: "Quads + Glutes", accent: "#F7B731", tag: "TUE",
      note: "Pure lower body — wrist fully rested. Push hard today.",
      exercises: [
        { name: "Barbell Back Squat", sets: 4, repRange: [8,10], restSecs: 120, startWeight: 15, increment: 2.5, unit: "kg", note: "Bar on upper traps. Chest tall, knees over toes. +2.5kg when you hit 4×10 cleanly." },
        { name: "Romanian Deadlift", sets: 4, repRange: [10,12], restSecs: 120, startWeight: 15, increment: 2.5, unit: "kg", note: "Hinge at hips, bar close to legs. Feel hamstring stretch. +2.5kg at 4×12." },
        { name: "Leg Extension", sets: 4, repRange: [12,15], restSecs: 75, startWeight: 5, increment: 2.5, unit: "kg", note: "Pause 1s at top. Slow lowering. +2.5kg when 4×15 is comfortable." },
        { name: "Barbell Hip Thrust", sets: 3, repRange: [12,15], restSecs: 90, startWeight: 10, increment: 2.5, unit: "kg", note: "Upper back on bench, bar across hips. Drive through heels. +2.5kg at 3×15." },
        { name: "Dumbbell Walking Lunge", sets: 3, repRange: [10,10], restSecs: 75, startWeight: 10, increment: 2, unit: "kg", note: "10 reps each leg. Torso upright. +2kg when it feels controlled throughout." },
        { name: "Standing Calf Raise", sets: 3, repRange: [15,20], restSecs: 60, startWeight: 10, increment: 2.5, unit: "kg", note: "Full range, slow. +2.5kg when 3×20 feels easy." },
      ],
    },
    {
      id: "C", label: "Day 3", name: "Upper B", focus: "Pull + Triceps", accent: "#FC5C65", tag: "THU",
      note: "Pulling focus — wrist stays neutral throughout. This is your biggest back day.",
      exercises: [
        { name: "Barbell Bent-Over Row", sets: 4, repRange: [8,10], restSecs: 120, startWeight: 15, increment: 2.5, unit: "kg", note: "Underhand grip, wrist neutral. Pull to navel. +2.5kg when you hit 4×10." },
        { name: "Dumbbell Single-Arm Row", sets: 3, repRange: [10,12], restSecs: 90, startWeight: 5, increment: 2, unit: "kg", note: "Brace on bench. Row elbow high. +2kg at 3×12 each side." },
        { name: "Barbell Upright Row", sets: 3, repRange: [10,12], restSecs: 90, startWeight: 10, increment: 2.5, unit: "kg", note: "Wide grip. Pull to chin. +2.5kg at 3×12." },
        { name: "Dumbbell Shrug", sets: 3, repRange: [15,15], restSecs: 60, startWeight: 10, increment: 2, unit: "kg", note: "Hold 1s at top. Straight up-down. +2kg when 3×15 feels effortless." },
        { name: "Overhead Tricep Extension", sets: 3, repRange: [10,12], restSecs: 75, startWeight: 5, increment: 2, unit: "kg", note: "Both hands on one DB. Elbows in. Wrist straight. +2kg at 3×12." },
        { name: "Tricep Kickback", sets: 3, repRange: [12,15], restSecs: 60, startWeight: 6, increment: 1, unit: "kg", note: "Upper arm parallel to floor. Full extension. +1kg at 3×15." },
      ],
    },
    {
      id: "D", label: "Day 4", name: "Lower B + Core", focus: "Hamstrings + Core", accent: "#A55EEA", tag: "FRI",
      note: "Heavy hinge day. Wrist fully rested — bring everything to the deadlift.",
      exercises: [
        { name: "Barbell Deadlift", sets: 4, repRange: [6,8], restSecs: 150, startWeight: 15, increment: 2.5, unit: "kg", note: "Overhand or mixed grip. Brace hard. +2.5kg when you hit 4×8 with perfect form." },
        { name: "Leg Curl (Bench)", sets: 4, repRange: [12,15], restSecs: 75, startWeight: 5, increment: 2.5, unit: "kg", note: "Slow and controlled. Hamstrings only — no momentum. +2.5kg at 4×15." },
        { name: "Barbell Reverse Lunge", sets: 3, repRange: [10,10], restSecs: 90, startWeight: 10, increment: 2.5, unit: "kg", note: "Step backward. Easier on knees. +2.5kg when 3×10 each leg feels controlled." },
        { name: "Dumbbell Goblet Squat", sets: 3, repRange: [12,15], restSecs: 75, startWeight: 5, increment: 2, unit: "kg", note: "One DB at chest. Deep as comfortable. +2kg at 3×15." },
        { name: "Ab Roller", sets: 3, repRange: [8,12], restSecs: 60, startWeight: 0, increment: 0, unit: "BW", note: "From knees. Slow rollout, brace hard. Progress by adding reps, then try full extension." },
        { name: "Dead Bug", sets: 3, repRange: [8,8], restSecs: 60, startWeight: 0, increment: 0, unit: "BW", note: "8 each side. Lower back flat to floor throughout. Progress by adding 1 rep/side per week." },
      ],
    },
  ],
};

// ─── STORAGE HELPERS ─────────────────────────────────────────────────────────
const STORAGE_KEY = "workout_po_v3";
const load = () => { try { return JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}"); } catch { return {}; } };
const save = (data) => { try { localStorage.setItem(STORAGE_KEY, JSON.stringify(data)); } catch {} };

// ─── APP ─────────────────────────────────────────────────────────────────────
export default function App() {
  const [tab, setTab] = useState("plan");
  const [activeDay, setActiveDay] = useState("A");
  const [currentPhase, setCurrentPhase] = useState(1);
  const [currentWeek, setCurrentWeek] = useState(1);
  const [storage, setStorage] = useState(load);
  const [checked, setChecked] = useState({});
  const [logModal, setLogModal] = useState(null); // { dayId, exIdx, exName }
  const [logInput, setLogInput] = useState({ weight: "", reps: "" });
  const [phaseChecked, setPhaseChecked] = useState({});

  const isDeloadWeek = currentWeek % 4 === 0;

  const persist = (next) => { setStorage(next); save(next); };

  // get the logged weight for an exercise this week
  const getLog = (dayId, exIdx) => storage[`${dayId}-${exIdx}-w${currentWeek}`] || null;

  // get previous week's weight to show progression
  const getPrevLog = (dayId, exIdx) => {
    for (let w = currentWeek - 1; w >= 1; w--) {
      const l = storage[`${dayId}-${exIdx}-w${w}`];
      if (l) return l;
    }
    return null;
  };

  const saveLog = () => {
    if (!logModal) return;
    const { dayId, exIdx } = logModal;
    const key = `${dayId}-${exIdx}-w${currentWeek}`;
    persist({ ...storage, [key]: { weight: logInput.weight, reps: logInput.reps, week: currentWeek } });
    setLogModal(null);
    setLogInput({ weight: "", reps: "" });
  };

  const openLog = (dayId, exIdx, exName, ex) => {
    const prev = getPrevLog(dayId, exIdx);
    setLogInput({
      weight: prev ? prev.weight : String(ex.startWeight),
      reps: prev ? prev.reps : String(ex.repRange[0]),
    });
    setLogModal({ dayId, exIdx, exName, ex });
  };

  const toggleCheck = (key) => setChecked((prev) => ({ ...prev, [key]: !prev[key] }));

  const current = plan.days.find((d) => d.id === activeDay);
  const completedCount = current.exercises.filter((_, i) => checked[`${activeDay}-${i}`]).length;
  const progress = (completedCount / current.exercises.length) * 100;

  const activePhaseData = pushupProgression.find((p) => p.phase === currentPhase);
  const totalPhaseSessions = 4;
  const completedSessions = Object.keys(phaseChecked).filter(k => k.startsWith(`p${currentPhase}-`)).length;

  // compute suggested weight for this week based on logs
  const getSuggestedWeight = (dayId, exIdx, ex) => {
    const prev = getPrevLog(dayId, exIdx);
    if (!prev) return ex.startWeight;
    const prevReps = parseInt(prev.reps);
    const prevWeight = parseFloat(prev.weight);
    if (prevReps >= ex.repRange[1] && ex.increment > 0) return prevWeight + ex.increment;
    return prevWeight;
  };

  const deloadSets = (sets) => Math.max(2, Math.ceil(sets * 0.6));

  return (
    <div style={{ fontFamily: "'Palatino Linotype', 'Book Antiqua', Palatino, serif", minHeight: "100vh", background: "#0A0A0F", color: "#EEEAE4" }}>

      {/* ── MODAL ── */}
      {logModal && (
        <div style={{ position: "fixed", inset: 0, background: "#000000CC", zIndex: 999, display: "flex", alignItems: "flex-end", justifyContent: "center" }}>
          <div style={{ background: "#12121C", border: "1px solid #2A2A3E", borderRadius: "16px 16px 0 0", padding: "24px 20px 36px", width: "100%", maxWidth: 500 }}>
            <div style={{ fontSize: 11, color: "#555", letterSpacing: "0.15em", textTransform: "uppercase", marginBottom: 4 }}>Week {currentWeek} · Log Set</div>
            <div style={{ fontSize: 18, fontWeight: 700, color: "#EEEAE4", marginBottom: 4 }}>{logModal.exName}</div>
            {logModal.ex.increment > 0 && (
              <div style={{ fontSize: 12, color: "#555", marginBottom: 18 }}>
                Target: {logModal.ex.repRange[0]}–{logModal.ex.repRange[1]} reps · Suggested: {getSuggestedWeight(logModal.dayId, logModal.exIdx, logModal.ex)}{logModal.ex.unit}
              </div>
            )}
            <div style={{ display: "flex", gap: 12, marginBottom: 20 }}>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 10, color: "#555", letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: 6 }}>Weight ({logModal.ex.unit})</div>
                <input
                  value={logInput.weight}
                  onChange={e => setLogInput(p => ({ ...p, weight: e.target.value }))}
                  placeholder={String(logModal.ex.startWeight)}
                  style={{ width: "100%", boxSizing: "border-box", background: "#0A0A0F", border: "1px solid #2A2A3E", borderRadius: 10, color: "#EEEAE4", fontSize: 22, fontWeight: 700, padding: "12px 14px", fontFamily: "inherit", outline: "none" }}
                  disabled={logModal.ex.unit === "BW"}
                />
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 10, color: "#555", letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: 6 }}>Reps Achieved</div>
                <input
                  value={logInput.reps}
                  onChange={e => setLogInput(p => ({ ...p, reps: e.target.value }))}
                  placeholder={String(logModal.ex.repRange[0])}
                  style={{ width: "100%", boxSizing: "border-box", background: "#0A0A0F", border: "1px solid #2A2A3E", borderRadius: 10, color: "#EEEAE4", fontSize: 22, fontWeight: 700, padding: "12px 14px", fontFamily: "inherit", outline: "none" }}
                />
              </div>
            </div>
            <div style={{ display: "flex", gap: 10 }}>
              <button onClick={() => setLogModal(null)} style={{ flex: 1, padding: "14px", background: "#1E1E2E", border: "none", borderRadius: 10, color: "#666", fontSize: 14, fontFamily: "inherit", cursor: "pointer" }}>Cancel</button>
              <button onClick={saveLog} style={{ flex: 2, padding: "14px", background: current.accent, border: "none", borderRadius: 10, color: "#0A0A0F", fontSize: 14, fontWeight: 700, fontFamily: "inherit", cursor: "pointer" }}>Save Log</button>
            </div>
          </div>
        </div>
      )}

      {/* ── TOP NAV ── */}
      <div style={{ background: "#0A0A0F", borderBottom: "1px solid #1E1E2E", padding: "20px 20px 0", position: "sticky", top: 0, zIndex: 100 }}>
        <div style={{ maxWidth: 680, margin: "0 auto" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 14 }}>
            <div>
              <div style={{ fontSize: 10, letterSpacing: "0.25em", color: "#555", textTransform: "uppercase", marginBottom: 2 }}>Progressive Overload</div>
              <h1 style={{ margin: 0, fontSize: 20, fontWeight: 700, color: "#EEEAE4" }}>4-Day Upper / Lower Split</h1>
            </div>
            {/* Week selector */}
            <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <button onClick={() => setCurrentWeek(w => Math.max(1, w - 1))} style={{ background: "#1E1E2E", border: "none", color: "#888", borderRadius: 6, width: 28, height: 28, cursor: "pointer", fontSize: 14, display: "flex", alignItems: "center", justifyContent: "center" }}>‹</button>
              <div style={{ textAlign: "center", minWidth: 52 }}>
                <div style={{ fontSize: 14, fontWeight: 700, color: isDeloadWeek ? "#F7B731" : "#EEEAE4" }}>Wk {currentWeek}</div>
                {isDeloadWeek && <div style={{ fontSize: 8, color: "#F7B731", letterSpacing: "0.1em" }}>DELOAD</div>}
              </div>
              <button onClick={() => setCurrentWeek(w => Math.min(WEEKS, w + 1))} style={{ background: "#1E1E2E", border: "none", color: "#888", borderRadius: 6, width: 28, height: 28, cursor: "pointer", fontSize: 14, display: "flex", alignItems: "center", justifyContent: "center" }}>›</button>
            </div>
          </div>

          {isDeloadWeek && (
            <div style={{ background: "#1A1500", border: "1px solid #F7B73140", borderRadius: 8, padding: "8px 12px", marginBottom: 12, fontSize: 12, color: "#F7B731" }}>
              ⚡ Deload week — do {Math.ceil(0.6 * 100)}% of normal sets at the same weight. Let your body recover and come back stronger.
            </div>
          )}

          {/* Tabs */}
          <div style={{ display: "flex", gap: 0, borderBottom: "1px solid #1E1E2E" }}>
            {[{ id: "plan", label: "Workout Plan" }, { id: "pushup", label: "Push-Up Track" }, { id: "progress", label: "My Progress" }].map(t => (
              <button key={t.id} onClick={() => setTab(t.id)} style={{ background: "transparent", border: "none", borderBottom: tab === t.id ? "2px solid #4ECDC4" : "2px solid transparent", color: tab === t.id ? "#4ECDC4" : "#555", padding: "10px 12px", fontSize: 12, fontFamily: "inherit", cursor: "pointer", fontWeight: tab === t.id ? 700 : 400, marginBottom: -1 }}>{t.label}</button>
            ))}
          </div>

          {tab === "plan" && (
            <div style={{ display: "flex", gap: 6, paddingTop: 12, paddingBottom: 12 }}>
              {plan.days.map(d => (
                <button key={d.id} onClick={() => setActiveDay(d.id)} style={{ flex: 1, padding: "9px 4px", background: activeDay === d.id ? d.accent : "#12121C", color: activeDay === d.id ? "#0A0A0F" : "#666", border: activeDay === d.id ? "none" : "1px solid #1E1E2E", borderRadius: 8, cursor: "pointer", transition: "all 0.2s", fontFamily: "inherit" }}>
                  <div style={{ fontSize: 9, letterSpacing: "0.15em", textTransform: "uppercase", marginBottom: 2, fontWeight: 700 }}>{d.tag}</div>
                  <div style={{ fontSize: 11, fontWeight: 600 }}>{d.name}</div>
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      <div style={{ maxWidth: 680, margin: "0 auto", padding: "20px 16px 80px" }}>

        {/* ══ PLAN TAB ══ */}
        {tab === "plan" && current && (
          <div>
            <div style={{ background: `linear-gradient(135deg, ${current.accent}18 0%, #12121C 100%)`, border: `1px solid ${current.accent}40`, borderRadius: 14, padding: "18px 20px", marginBottom: 16 }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                <div>
                  <div style={{ fontSize: 10, color: current.accent, letterSpacing: "0.2em", textTransform: "uppercase", marginBottom: 3 }}>{current.tag} · {current.label}</div>
                  <div style={{ fontSize: 22, fontWeight: 700, color: "#EEEAE4", marginBottom: 2 }}>{current.name}</div>
                  <div style={{ fontSize: 12, color: "#666" }}>{current.focus}</div>
                </div>
                <div style={{ textAlign: "right" }}>
                  <div style={{ fontSize: 26, fontWeight: 700, color: current.accent }}>{completedCount}</div>
                  <div style={{ fontSize: 11, color: "#555" }}>of {current.exercises.length}</div>
                </div>
              </div>
              {current.note && <div style={{ marginTop: 10, fontSize: 12, color: "#666", background: "#0A0A0F", borderRadius: 8, padding: "8px 12px", borderLeft: `3px solid ${current.accent}60` }}>{current.note}</div>}
              <div style={{ marginTop: 12, background: "#1E1E2E", borderRadius: 99, height: 3, overflow: "hidden" }}>
                <div style={{ height: "100%", width: `${progress}%`, background: current.accent, borderRadius: 99, transition: "width 0.4s ease" }} />
              </div>
            </div>

            {current.exercises.map((ex, i) => {
              const key = `${activeDay}-${i}`;
              const done = !!checked[key];
              const log = getLog(activeDay, i);
              const prev = getPrevLog(activeDay, i);
              const suggested = getSuggestedWeight(activeDay, i, ex);
              const actualSets = isDeloadWeek ? deloadSets(ex.sets) : ex.sets;
              const hitTarget = prev && parseInt(prev.reps) >= ex.repRange[1] && ex.increment > 0;

              return (
                <div key={i} style={{ background: done ? "#0D1A10" : "#12121C", border: `1px solid ${done ? "#26de8140" : "#1E1E2E"}`, borderRadius: 12, padding: "14px 16px", marginBottom: 9, transition: "all 0.25s" }}>
                  <div style={{ display: "flex", alignItems: "flex-start", gap: 10 }}>
                    {/* checkbox */}
                    <div onClick={() => toggleCheck(key)} style={{ width: 22, height: 22, borderRadius: 6, flexShrink: 0, marginTop: 1, border: `2px solid ${done ? "#26de81" : "#333"}`, background: done ? "#26de81" : "transparent", display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer", transition: "all 0.2s" }}>
                      {done && <span style={{ color: "#0A0A0F", fontSize: 12, fontWeight: 700 }}>✓</span>}
                    </div>

                    <div style={{ flex: 1 }}>
                      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 6, flexWrap: "wrap" }}>
                        <div style={{ fontSize: 14, fontWeight: 700, color: done ? "#555" : "#EEEAE4", textDecoration: done ? "line-through" : "none" }}>
                          {ex.name}
                          {ex.isPushup && <span style={{ marginLeft: 6, fontSize: 9, background: "#4ECDC422", color: "#4ECDC4", border: "1px solid #4ECDC440", borderRadius: 99, padding: "2px 7px", fontWeight: 700, verticalAlign: "middle" }}>PH.{currentPhase}</span>}
                          {hitTarget && !ex.isPushup && <span style={{ marginLeft: 6, fontSize: 9, background: "#26de8122", color: "#26de81", border: "1px solid #26de8140", borderRadius: 99, padding: "2px 7px", fontWeight: 700, verticalAlign: "middle" }}>↑ ADD WEIGHT</span>}
                        </div>
                        <div style={{ display: "flex", gap: 5, alignItems: "center" }}>
                          <span style={{ background: current.accent + "20", color: current.accent, border: `1px solid ${current.accent}40`, borderRadius: 99, padding: "2px 9px", fontSize: 11, fontWeight: 600 }}>
                            {actualSets}×{ex.repRange[0]}–{ex.repRange[1]}
                          </span>
                        </div>
                      </div>

                      {/* weight suggestion row */}
                      {!ex.isPushup && (
                        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: 6, marginBottom: 6 }}>
                          <div style={{ fontSize: 12, color: "#555" }}>
                            {ex.unit !== "BW" ? (
                              <>Target: <span style={{ color: "#EEEAE4", fontWeight: 700 }}>{suggested}{ex.unit}</span>
                              {prev && <span style={{ color: "#444", marginLeft: 8 }}>prev: {prev.weight}{ex.unit} × {prev.reps}</span>}</>
                            ) : "Bodyweight"}
                          </div>
                          <button onClick={() => openLog(activeDay, i, ex.name, ex)} style={{ background: log ? "#26de8120" : current.accent + "20", border: `1px solid ${log ? "#26de8140" : current.accent + "40"}`, color: log ? "#26de81" : current.accent, borderRadius: 8, padding: "4px 10px", fontSize: 11, fontWeight: 700, fontFamily: "inherit", cursor: "pointer" }}>
                            {log ? `✓ ${log.weight}${ex.unit} × ${log.reps}` : "Log"}
                          </button>
                        </div>
                      )}

                      <div style={{ fontSize: 12, color: "#5A5A6A", lineHeight: 1.65, background: "#0A0A0F", borderRadius: 8, padding: "7px 10px", borderLeft: `3px solid ${ex.isPushup ? "#4ECDC4" : current.accent}50` }}>
                        {ex.isPushup
                          ? `Current: ${pushupProgression.find(p => p.phase === currentPhase)?.name} — ${pushupProgression.find(p => p.phase === currentPhase)?.sets}×${pushupProgression.find(p => p.phase === currentPhase)?.reps}. Track in Push-Up tab.`
                          : `💬 ${ex.note}`}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}

            {completedCount === current.exercises.length && (
              <div style={{ background: "linear-gradient(135deg, #0D1A10, #101A14)", border: "1px solid #26de8140", borderRadius: 14, padding: 22, textAlign: "center", marginTop: 12 }}>
                <div style={{ fontSize: 32, marginBottom: 8 }}>🎯</div>
                <div style={{ fontSize: 16, fontWeight: 700, color: "#26de81" }}>Session Complete!</div>
                <div style={{ fontSize: 13, color: "#555", marginTop: 4 }}>Rest up. You're building something.</div>
              </div>
            )}

            {/* PO explainer */}
            <div style={{ marginTop: 20, background: "#12121C", border: "1px solid #1E1E2E", borderRadius: 12, padding: "14px 16px" }}>
              <div style={{ fontSize: 10, color: "#555", letterSpacing: "0.15em", textTransform: "uppercase", marginBottom: 10 }}>How Progressive Overload Works Here</div>
              {[
                { icon: "1️⃣", text: "Each exercise has a rep range (e.g. 10–12). Work within that range every set." },
                { icon: "2️⃣", text: "When you hit the TOP of the rep range on ALL sets → add weight next session (see the increment on each exercise)." },
                { icon: "3️⃣", text: "If you fall short of the bottom of the rep range, keep the same weight until you do." },
                { icon: "4️⃣", text: "Every 4th week is a Deload — fewer sets, same weight. This is when you actually grow." },
              ].map((r, i) => (
                <div key={i} style={{ display: "flex", gap: 10, marginBottom: 8, fontSize: 12, color: "#7A7A8A", lineHeight: 1.6 }}>
                  <span>{r.icon}</span><span>{r.text}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ══ PUSH-UP TAB ══ */}
        {tab === "pushup" && (
          <div>
            <div style={{ marginBottom: 20 }}>
              <div style={{ fontSize: 11, color: "#555", letterSpacing: "0.15em", textTransform: "uppercase", marginBottom: 10 }}>Your Phase</div>
              <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
                {pushupProgression.map(p => (
                  <button key={p.phase} onClick={() => setCurrentPhase(p.phase)} style={{ padding: "7px 14px", background: currentPhase === p.phase ? p.color : "#12121C", color: currentPhase === p.phase ? "#0A0A0F" : "#555", border: currentPhase === p.phase ? "none" : "1px solid #1E1E2E", borderRadius: 99, fontSize: 12, fontWeight: 700, fontFamily: "inherit", cursor: "pointer" }}>Phase {p.phase}</button>
                ))}
              </div>
            </div>

            {activePhaseData && (
              <div>
                <div style={{ background: `linear-gradient(135deg, ${activePhaseData.color}18 0%, #12121C 60%)`, border: `1px solid ${activePhaseData.color}40`, borderRadius: 16, padding: "22px 20px", marginBottom: 16 }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                    <div>
                      <div style={{ fontSize: 10, color: activePhaseData.color, letterSpacing: "0.2em", textTransform: "uppercase", marginBottom: 4 }}>Phase {activePhaseData.phase} · {activePhaseData.duration}</div>
                      <div style={{ fontSize: 22, fontWeight: 700, color: "#EEEAE4", marginBottom: 4 }}>{activePhaseData.name}</div>
                      <div style={{ fontSize: 12, color: "#666" }}>{activePhaseData.wristAngle}</div>
                    </div>
                    <div style={{ textAlign: "right" }}>
                      <div style={{ fontSize: 26, fontWeight: 700, color: activePhaseData.color }}>{activePhaseData.sets}×</div>
                      <div style={{ fontSize: 12, color: "#666" }}>{activePhaseData.reps}</div>
                    </div>
                  </div>
                  <div style={{ display: "flex", gap: 10, marginTop: 16 }}>
                    {[{ label: "Sets", val: activePhaseData.sets }, { label: "Reps", val: activePhaseData.reps }, { label: "Rest", val: activePhaseData.rest }].map(s => (
                      <div key={s.label} style={{ flex: 1, background: "#0A0A0F", borderRadius: 10, padding: "10px 8px", textAlign: "center", border: "1px solid #1E1E2E" }}>
                        <div style={{ fontSize: 14, fontWeight: 700, color: activePhaseData.color }}>{s.val}</div>
                        <div style={{ fontSize: 10, color: "#555", textTransform: "uppercase", letterSpacing: "0.1em" }}>{s.label}</div>
                      </div>
                    ))}
                  </div>
                </div>

                <div style={{ background: "#12121C", border: "1px solid #1E1E2E", borderLeft: `4px solid ${activePhaseData.color}`, borderRadius: 12, padding: "14px 16px", marginBottom: 14 }}>
                  <div style={{ fontSize: 10, color: "#555", letterSpacing: "0.15em", textTransform: "uppercase", marginBottom: 8 }}>Technique</div>
                  <div style={{ fontSize: 13, color: "#B0ADA8", lineHeight: 1.75 }}>{activePhaseData.cue}</div>
                </div>

                <div style={{ background: "#0D1A10", border: "1px solid #26de8130", borderRadius: 12, padding: "12px 16px", marginBottom: 20 }}>
                  <div style={{ fontSize: 10, color: "#26de81", letterSpacing: "0.15em", textTransform: "uppercase", marginBottom: 6 }}>🔓 Unlock Next Phase</div>
                  <div style={{ fontSize: 13, color: "#8A8A8A", lineHeight: 1.6 }}>{activePhaseData.unlock}</div>
                </div>

                <div style={{ marginBottom: 20 }}>
                  <div style={{ fontSize: 11, color: "#555", letterSpacing: "0.15em", textTransform: "uppercase", marginBottom: 10 }}>Session Tracker — Phase {activePhaseData.phase}</div>
                  <div style={{ display: "flex", gap: 8 }}>
                    {Array.from({ length: totalPhaseSessions }).map((_, i) => {
                      const k = `p${currentPhase}-s${i}`;
                      const done = !!phaseChecked[k];
                      return (
                        <button key={i} onClick={() => setPhaseChecked(p => ({ ...p, [k]: !p[k] }))} style={{ flex: 1, padding: "14px 8px", background: done ? activePhaseData.color : "#12121C", color: done ? "#0A0A0F" : "#444", border: done ? "none" : "1px solid #1E1E2E", borderRadius: 10, cursor: "pointer", fontFamily: "inherit", fontWeight: 700, fontSize: 12 }}>
                          {done ? "✓" : `Sess ${i + 1}`}
                        </button>
                      );
                    })}
                  </div>
                  <div style={{ fontSize: 11, color: "#444", marginTop: 8 }}>
                    {completedSessions}/{totalPhaseSessions} sessions
                    {completedSessions === totalPhaseSessions && activePhaseData.phase < 5 && <span style={{ color: "#26de81", marginLeft: 8 }}>→ Ready for Phase {activePhaseData.phase + 1}!</span>}
                    {completedSessions === totalPhaseSessions && activePhaseData.phase === 5 && <span style={{ color: "#26de81", marginLeft: 8 }}>→ Full push-ups! 💪</span>}
                  </div>
                </div>

                <div style={{ fontSize: 11, color: "#555", letterSpacing: "0.15em", textTransform: "uppercase", marginBottom: 10 }}>Road Map</div>
                {pushupProgression.map(p => (
                  <div key={p.phase} onClick={() => setCurrentPhase(p.phase)} style={{ display: "flex", alignItems: "center", gap: 12, padding: "12px 14px", background: currentPhase === p.phase ? `${p.color}15` : "#12121C", border: `1px solid ${currentPhase === p.phase ? p.color + "50" : "#1E1E2E"}`, borderRadius: 10, marginBottom: 8, cursor: "pointer" }}>
                    <div style={{ width: 30, height: 30, borderRadius: 99, background: p.color + "22", border: `2px solid ${p.color}60`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 12, fontWeight: 700, color: p.color, flexShrink: 0 }}>{p.phase}</div>
                    <div style={{ flex: 1 }}>
                      <div style={{ fontSize: 13, fontWeight: 700, color: currentPhase === p.phase ? "#EEEAE4" : "#888" }}>{p.name}</div>
                      <div style={{ fontSize: 11, color: "#555" }}>{p.duration} · {p.sets}×{p.reps}</div>
                    </div>
                    {currentPhase === p.phase && <div style={{ fontSize: 9, color: p.color, letterSpacing: "0.1em" }}>CURRENT</div>}
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* ══ PROGRESS TAB ══ */}
        {tab === "progress" && (
          <div>
            <div style={{ fontSize: 11, color: "#555", letterSpacing: "0.15em", textTransform: "uppercase", marginBottom: 16 }}>Your Logged Lifts — All Time</div>
            {plan.days.map(day => {
              const hasAnyLog = day.exercises.some((_, i) => Object.keys(storage).some(k => k.startsWith(`${day.id}-${i}-`)));
              if (!hasAnyLog) return null;
              return (
                <div key={day.id} style={{ marginBottom: 24 }}>
                  <div style={{ fontSize: 12, color: day.accent, letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: 10, fontWeight: 700 }}>{day.name} — {day.focus}</div>
                  {day.exercises.map((ex, i) => {
                    if (ex.isPushup) return null;
                    const logs = [];
                    for (let w = 1; w <= WEEKS; w++) {
                      const l = storage[`${day.id}-${i}-w${w}`];
                      if (l) logs.push({ week: w, ...l });
                    }
                    if (logs.length === 0) return null;
                    const best = logs.reduce((a, b) => parseFloat(a.weight) >= parseFloat(b.weight) ? a : b);
                    return (
                      <div key={i} style={{ background: "#12121C", border: "1px solid #1E1E2E", borderRadius: 12, padding: "12px 14px", marginBottom: 8 }}>
                        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 8 }}>
                          <div style={{ fontSize: 13, fontWeight: 700, color: "#EEEAE4" }}>{ex.name}</div>
                          <div style={{ fontSize: 11, color: "#26de81" }}>🏆 {best.weight}{ex.unit}</div>
                        </div>
                        <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
                          {logs.map((l, li) => (
                            <div key={li} style={{ background: "#0A0A0F", border: "1px solid #1E1E2E", borderRadius: 8, padding: "5px 9px", fontSize: 11 }}>
                              <span style={{ color: "#555" }}>Wk{l.week} </span>
                              <span style={{ color: "#EEEAE4", fontWeight: 700 }}>{l.weight}{ex.unit}</span>
                              <span style={{ color: "#555" }}> ×{l.reps}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    );
                  })}
                </div>
              );
            })}
            {Object.keys(storage).length === 0 && (
              <div style={{ textAlign: "center", padding: "60px 20px", color: "#333" }}>
                <div style={{ fontSize: 36, marginBottom: 12 }}>📊</div>
                <div style={{ fontSize: 14 }}>No logs yet.</div>
                <div style={{ fontSize: 12, marginTop: 6 }}>Head to the Workout Plan tab and hit "Log" on each exercise after your set.</div>
              </div>
            )}
          </div>
        )}

      </div>
    </div>
  );
}