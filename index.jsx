import { useState } from "react";

const roadmapData = [
  {
    time: "7h45 – 8h30",
    phase: "ACCUEIL & LANCEMENT",
    type: "event",
    color: "#64748b",
    icon: "☕",
    tasks: [
      { role: "Tous", text: "Réseautage, inscription, petit-déjeuner" },
      { role: "Tous", text: "Écoute attentive du défi NBI — noter les mots-clés" },
      { role: "Affaires", text: "Préparer 3 hypothèses d'irritants clients (auto, habitation, vie)" },
      { role: "TI", text: "Configurer environnement : Claude, ElevenLabs, Hedra, Udio" },
    ],
    milestone: null,
    tools: [],
  },
  {
    time: "8h30 – 10h00",
    phase: "IDÉATION — Comprendre & Cadrer",
    type: "work",
    color: "#6366f1",
    icon: "🧠",
    tasks: [
      { role: "Affaires", text: "Cartographier le parcours client : 5 moments critiques (soumission, modification, réclamation, renouvellement, sinistre)" },
      { role: "Affaires", text: "Définir 2 personas cibles + leurs irritants prioritaires" },
      { role: "TI", text: "Identifier les signaux de détection d'insatisfaction (données comportementales, textuelles)" },
      { role: "Tous", text: "Voter sur 1 scénario NBI fort à démontrer en démo" },
      { role: "TI", text: "Esquisser l'architecture IA (détection → décision → interaction)" },
    ],
    milestone: "✅ Décision du scénario principal prise avant 10h00",
    tools: ["Claude"],
    toolDetails: "Utiliser Claude pour générer des personas, brainstorm d'interactions, et valider la logique NBI",
  },
  {
    time: "10h00 – 12h00",
    phase: "IDÉATION — Concevoir & Scénariser",
    type: "work",
    color: "#8b5cf6",
    icon: "✏️",
    tasks: [
      { role: "Affaires", text: "Rédiger le script vidéo complet (4 sections : intro, pitch, démo, clôture)" },
      { role: "TI", text: "Développer le prototype / maquette de la solution NBI" },
      { role: "TI", text: "Générer la musique de fond avec Udio (ton : professionnel, dynamique)" },
      { role: "Affaires", text: "Préparer le storyboard de la vidéo (images clés, timing par section)" },
      { role: "Tous", text: "Review croisée : affaires valide la faisabilité tech, TI valide la logique métier" },
    ],
    milestone: "✅ Script vidéo finalisé + prototype fonctionnel avant 12h00",
    tools: ["Claude", "Udio"],
    toolDetails: "Claude : rédaction du script & slides | Udio : génération de la trame sonore",
  },
  {
    time: "12h00 – 13h00",
    phase: "DÎNER — Pause Stratégique",
    type: "break",
    color: "#0ea5e9",
    icon: "🍽️",
    tasks: [
      { role: "Tous", text: "Recharge et décompression — quitter l'écran 30 min" },
      { role: "Affaires", text: "Relire le script à voix haute, ajuster le timing" },
      { role: "TI", text: "Identifier les 2 risques techniques majeurs de l'après-midi" },
    ],
    milestone: null,
    tools: [],
  },
  {
    time: "13h00 – 14h30",
    phase: "DÉVELOPPEMENT — Prototype & Assets",
    type: "work",
    color: "#10b981",
    icon: "⚙️",
    tasks: [
      { role: "TI", text: "Finaliser le prototype technique démontrable (dashboard NBI, flux de décision IA)" },
      { role: "Affaires", text: "Enregistrer la voix off avec ElevenLabs (voix professionnelle, ton assuré)" },
      { role: "Affaires", text: "Créer l'avatar présentateur avec Hedra (vidéo animée 30-45 sec par section)" },
      { role: "TI", text: "Préparer les captures d'écran / screen recording de la démo technique" },
    ],
    milestone: "✅ Voix off enregistrée + démo technique capturable avant 14h30",
    tools: ["ElevenLabs", "Hedra", "Claude"],
    toolDetails: "ElevenLabs : voix off du pitch | Hedra : avatar animé | Claude : affiner les messages clés",
  },
  {
    time: "14h30 – 15h45",
    phase: "PRODUCTION — Montage Vidéo",
    type: "work",
    color: "#f59e0b",
    icon: "🎬",
    tasks: [
      { role: "TI", text: "Assembler les 4 sections dans Kling : intro (15s), pitch (40s), démo (45s), clôture (20s)" },
      { role: "Affaires", text: "Ajouter logo, transitions, sous-titres dans Kling" },
      { role: "TI", text: "Mixer la musique Udio en fond (volume -20dB sous la voix)" },
      { role: "Affaires", text: "Vérification du timing : vidéo ≤ 2 minutes" },
      { role: "Tous", text: "Visionnage collectif — feedback rapide et corrections mineures" },
    ],
    milestone: "✅ Vidéo V1 exportée avant 15h45",
    tools: ["Kling", "Udio", "Hedra"],
    toolDetails: "Kling : montage final | Udio : mixage audio | Hedra : insertion avatar",
  },
  {
    time: "15h00 – 15h15",
    phase: "PAUSE CAFÉ",
    type: "break",
    color: "#64748b",
    icon: "☕",
    tasks: [
      { role: "Tous", text: "Rafraîchissements — décompresser avant la ligne droite finale" },
    ],
    milestone: null,
    tools: [],
  },
  {
    time: "15h45 – 16h00",
    phase: "CORRECTIONS VIDÉO",
    type: "work",
    color: "#ef4444",
    icon: "🔧",
    tasks: [
      { role: "TI", text: "Corriger les 3 retours max identifiés en V1" },
      { role: "Affaires", text: "Valider le message final — cohérence avec les 5 critères du jury" },
      { role: "Tous", text: "Export vidéo V2 finale — format MP4, vérifier la lecture" },
    ],
    milestone: "🏁 VIDÉO FINALE LIVRÉE À 16h00",
    tools: ["Kling"],
    toolDetails: "Kling : export final MP4",
  },
  {
    time: "16h00 – 17h00",
    phase: "PRÉSENTATION LIVE — Finalisation",
    type: "present",
    color: "#ec4899",
    icon: "🎤",
    tasks: [
      { role: "Tous", text: "Structurer la présentation live (7 min) : problème → solution → démo → impact → prochaines étapes" },
      { role: "Affaires", text: "Préparer les réponses aux Q&R probables du jury" },
      { role: "TI", text: "Tester la diffusion de la vidéo sur le poste de présentation" },
      { role: "Tous", text: "2 répétitions à voix haute — respecter 7 min exactement" },
    ],
    milestone: "✅ Équipe prête à présenter à 17h00",
    tools: [],
    toolDetails: "",
  },
];

const roleColors = {
  Affaires: { bg: "#dbeafe", text: "#1d4ed8", border: "#93c5fd" },
  TI: { bg: "#d1fae5", text: "#065f46", border: "#6ee7b7" },
  Tous: { bg: "#fef3c7", text: "#92400e", border: "#fcd34d" },
};

const toolColors = {
  Claude: "#7c3aed",
  ElevenLabs: "#0891b2",
  Hedra: "#be185d",
  Kling: "#d97706",
  Udio: "#059669",
};

export default function HackathonRoadmap() {
  const [expanded, setExpanded] = useState(null);

  return (
    <div style={{
      fontFamily: "'DM Mono', 'Courier New', monospace",
      background: "#0a0a14",
      minHeight: "100vh",
      color: "#e2e8f0",
      padding: "32px 16px",
    }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@300;400;500&family=Space+Grotesk:wght@400;600;700&display=swap');
        * { box-sizing: border-box; }
        .phase-card { cursor: pointer; transition: all 0.2s ease; border: 1px solid rgba(255,255,255,0.06); }
        .phase-card:hover { transform: translateX(4px); border-color: rgba(255,255,255,0.15); }
        .task-item { animation: fadeIn 0.2s ease; }
        @keyframes fadeIn { from { opacity: 0; transform: translateY(-6px); } to { opacity: 1; transform: translateY(0); } }
        .tool-badge { transition: transform 0.15s; }
        .tool-badge:hover { transform: scale(1.08); }
        .milestone-bar { animation: pulse 2s infinite; }
        @keyframes pulse { 0%,100% { opacity: 1; } 50% { opacity: 0.7; } }
        ::-webkit-scrollbar { width: 4px; } 
        ::-webkit-scrollbar-track { background: #0a0a14; }
        ::-webkit-scrollbar-thumb { background: #334155; border-radius: 2px; }
      `}</style>

      {/* Header */}
      <div style={{ textAlign: "center", marginBottom: 48, position: "relative" }}>
        <div style={{
          position: "absolute", top: -20, left: "50%", transform: "translateX(-50%)",
          width: 300, height: 300, borderRadius: "50%",
          background: "radial-gradient(circle, rgba(99,102,241,0.15) 0%, transparent 70%)",
          pointerEvents: "none",
        }} />
        <div style={{
          display: "inline-block",
          background: "linear-gradient(135deg, #6366f1, #8b5cf6)",
          color: "white", fontSize: 11, fontWeight: 500,
          letterSpacing: "0.2em", padding: "4px 14px", borderRadius: 4,
          marginBottom: 12, fontFamily: "'DM Mono', monospace",
        }}>
          INNOVIA — 14 MARS 2026
        </div>
        <h1 style={{
          fontFamily: "'Space Grotesk', sans-serif",
          fontSize: "clamp(24px, 5vw, 40px)",
          fontWeight: 700, margin: "0 0 8px",
          background: "linear-gradient(135deg, #fff 40%, #a5b4fc)",
          WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent",
          lineHeight: 1.2,
        }}>
          Feuille de Route Équipe
        </h1>
        <p style={{ color: "#94a3b8", fontSize: 13, margin: "0 0 4px", letterSpacing: "0.05em" }}>
          Next‑Best‑Interaction — Satisfaction & Rétention Client en Assurance
        </p>
        <p style={{ color: "#475569", fontSize: 11, margin: 0 }}>
          Livrable : vidéo 2 min · Claude · ElevenLabs · Hedra · Kling · Udio
        </p>

        {/* Criteria pills */}
        <div style={{ display: "flex", justifyContent: "center", gap: 8, marginTop: 20, flexWrap: "wrap" }}>
          {["Innovation /20", "Pertinence /20", "Faisabilité /20", "Impact /20", "Présentation /20"].map(c => (
            <span key={c} style={{
              background: "rgba(99,102,241,0.12)", border: "1px solid rgba(99,102,241,0.3)",
              color: "#a5b4fc", fontSize: 10, padding: "3px 10px", borderRadius: 20,
              letterSpacing: "0.05em",
            }}>{c}</span>
          ))}
        </div>
      </div>

      {/* Timeline */}
      <div style={{ maxWidth: 780, margin: "0 auto", position: "relative" }}>
        {/* Vertical line */}
        <div style={{
          position: "absolute", left: 28, top: 0, bottom: 0,
          width: 2,
          background: "linear-gradient(to bottom, #6366f1, #8b5cf6, #10b981, #f59e0b, #ef4444, #ec4899)",
          opacity: 0.3,
        }} />

        {roadmapData.map((phase, i) => {
          const isOpen = expanded === i;
          const isBreak = phase.type === "break";

          return (
            <div key={i} style={{ display: "flex", gap: 16, marginBottom: isBreak ? 12 : 20, alignItems: "flex-start" }}>
              {/* Dot */}
              <div style={{
                width: 56, flexShrink: 0, display: "flex", flexDirection: "column", alignItems: "center",
                paddingTop: 14,
              }}>
                <div style={{
                  width: 36, height: 36, borderRadius: "50%",
                  background: isBreak ? "#1e293b" : `${phase.color}22`,
                  border: `2px solid ${phase.color}`,
                  display: "flex", alignItems: "center", justifyContent: "center",
                  fontSize: 16, flexShrink: 0, zIndex: 1, position: "relative",
                  boxShadow: isBreak ? "none" : `0 0 16px ${phase.color}44`,
                }}>
                  {phase.icon}
                </div>
              </div>

              {/* Card */}
              <div
                className="phase-card"
                onClick={() => !isBreak && setExpanded(isOpen ? null : i)}
                style={{
                  flex: 1, borderRadius: 12,
                  background: isBreak
                    ? "rgba(30,41,59,0.4)"
                    : `linear-gradient(135deg, rgba(15,15,30,0.9), rgba(20,20,40,0.8))`,
                  padding: isBreak ? "12px 16px" : "16px 20px",
                  borderLeft: `3px solid ${phase.color}`,
                  cursor: isBreak ? "default" : "pointer",
                }}
              >
                {/* Header */}
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 8 }}>
                  <div style={{ flex: 1 }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 4, flexWrap: "wrap" }}>
                      <span style={{
                        fontFamily: "'DM Mono', monospace",
                        fontSize: 11, color: phase.color, letterSpacing: "0.08em",
                        background: `${phase.color}18`, padding: "2px 8px", borderRadius: 4,
                      }}>
                        {phase.time}
                      </span>
                      {phase.tools.map(t => (
                        <span key={t} className="tool-badge" style={{
                          fontSize: 9, padding: "2px 7px", borderRadius: 10,
                          background: `${toolColors[t]}22`, color: toolColors[t],
                          border: `1px solid ${toolColors[t]}44`, letterSpacing: "0.05em",
                        }}>
                          {t}
                        </span>
                      ))}
                    </div>
                    <h3 style={{
                      fontFamily: "'Space Grotesk', sans-serif",
                      margin: 0, fontSize: isBreak ? 13 : 15,
                      fontWeight: 600, color: isBreak ? "#64748b" : "#f1f5f9",
                      letterSpacing: "0.02em",
                    }}>
                      {phase.phase}
                    </h3>
                  </div>
                  {!isBreak && (
                    <span style={{
                      color: "#475569", fontSize: 16, marginTop: 2,
                      transform: isOpen ? "rotate(180deg)" : "rotate(0)",
                      transition: "transform 0.2s",
                    }}>
                      ▾
                    </span>
                  )}
                </div>

                {/* Break tasks inline */}
                {isBreak && phase.tasks.length > 0 && (
                  <p style={{ margin: "6px 0 0", fontSize: 12, color: "#64748b" }}>
                    {phase.tasks[0].text}
                  </p>
                )}

                {/* Milestone preview */}
                {!isBreak && phase.milestone && !isOpen && (
                  <div style={{
                    marginTop: 8, fontSize: 11, color: "#10b981",
                    fontFamily: "'DM Mono', monospace",
                  }}>
                    {phase.milestone}
                  </div>
                )}

                {/* Expanded content */}
                {isOpen && (
                  <div style={{ marginTop: 16 }}>
                    {/* Tasks */}
                    <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                      {phase.tasks.map((task, j) => {
                        const rc = roleColors[task.role];
                        return (
                          <div key={j} className="task-item" style={{
                            display: "flex", gap: 10, alignItems: "flex-start",
                          }}>
                            <span style={{
                              flexShrink: 0, fontSize: 9, fontWeight: 600,
                              padding: "2px 7px", borderRadius: 4,
                              background: rc.bg, color: rc.text,
                              border: `1px solid ${rc.border}`,
                              letterSpacing: "0.06em", marginTop: 1,
                            }}>
                              {task.role}
                            </span>
                            <span style={{ fontSize: 13, color: "#cbd5e1", lineHeight: 1.5 }}>
                              {task.text}
                            </span>
                          </div>
                        );
                      })}
                    </div>

                    {/* Tool tip */}
                    {phase.toolDetails && (
                      <div style={{
                        marginTop: 14, padding: "10px 14px", borderRadius: 8,
                        background: "rgba(99,102,241,0.08)", border: "1px solid rgba(99,102,241,0.2)",
                      }}>
                        <div style={{ fontSize: 10, color: "#818cf8", letterSpacing: "0.1em", marginBottom: 4 }}>
                          💡 OUTILS
                        </div>
                        <div style={{ fontSize: 12, color: "#94a3b8" }}>{phase.toolDetails}</div>
                      </div>
                    )}

                    {/* Milestone */}
                    {phase.milestone && (
                      <div className="milestone-bar" style={{
                        marginTop: 14, padding: "8px 14px", borderRadius: 8,
                        background: "rgba(16,185,129,0.08)",
                        border: "1px solid rgba(16,185,129,0.3)",
                        fontSize: 12, color: "#34d399", fontWeight: 600,
                        fontFamily: "'DM Mono', monospace",
                      }}>
                        {phase.milestone}
                      </div>
                    )}
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Video structure */}
      <div style={{ maxWidth: 780, margin: "40px auto 0", padding: "24px", borderRadius: 16,
        background: "rgba(15,15,30,0.8)", border: "1px solid rgba(139,92,246,0.3)" }}>
        <div style={{ fontFamily: "'Space Grotesk', sans-serif", fontWeight: 700,
          fontSize: 14, color: "#a5b4fc", marginBottom: 16, letterSpacing: "0.08em" }}>
          🎬 STRUCTURE VIDÉO 2 MIN
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(160px, 1fr))", gap: 10 }}>
          {[
            { label: "INTRO / LOGO", time: "0:00 – 0:15", tool: "Hedra", tip: "Avatar + identité visuelle", color: "#6366f1" },
            { label: "PITCH DE VENTE", time: "0:15 – 0:55", tool: "ElevenLabs", tip: "Problème → Solution NBI", color: "#8b5cf6" },
            { label: "DÉMO TECHNIQUE", time: "0:55 – 1:40", tool: "Kling", tip: "Prototype en action", color: "#10b981" },
            { label: "CLÔTURE", time: "1:40 – 2:00", tool: "Udio", tip: "Impact + CTA fort", color: "#f59e0b" },
          ].map(s => (
            <div key={s.label} style={{
              padding: "12px 14px", borderRadius: 10,
              background: `${s.color}10`, border: `1px solid ${s.color}30`,
            }}>
              <div style={{ fontSize: 10, fontWeight: 700, color: s.color, letterSpacing: "0.1em", marginBottom: 4 }}>
                {s.label}
              </div>
              <div style={{ fontSize: 11, color: "#94a3b8", marginBottom: 6 }}>{s.time}</div>
              <div style={{ fontSize: 10, color: "#64748b" }}>{s.tip}</div>
              <div style={{
                marginTop: 6, fontSize: 9, padding: "1px 7px", borderRadius: 10, display: "inline-block",
                background: `${toolColors[s.tool] || s.color}22`, color: toolColors[s.tool] || s.color,
                border: `1px solid ${toolColors[s.tool] || s.color}44`,
              }}>
                {s.tool}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Legend */}
      <div style={{ maxWidth: 780, margin: "20px auto 0", display: "flex", gap: 16, justifyContent: "center", flexWrap: "wrap" }}>
        {Object.entries(roleColors).map(([role, c]) => (
          <span key={role} style={{
            fontSize: 11, padding: "3px 10px", borderRadius: 4,
            background: c.bg, color: c.text, border: `1px solid ${c.border}`,
          }}>
            {role === "Affaires" ? "🔵 Profil Affaires" : role === "TI" ? "🟢 Profil TI" : "🟡 Toute l'équipe"}
          </span>
        ))}
        <span style={{ fontSize: 11, color: "#475569" }}>— Cliquez sur chaque phase pour voir le détail</span>
      </div>

      <div style={{ textAlign: "center", marginTop: 40, fontSize: 10, color: "#334155", letterSpacing: "0.1em" }}>
        INNOVIA · CGI INC. · HÔTEL ROYAL WILLIAM · QUÉBEC
      </div>
    </div>
  );
}