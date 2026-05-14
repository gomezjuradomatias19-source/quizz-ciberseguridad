import { useState, useEffect, useCallback } from "react";

const QUESTIONS = [
  {
    category: "Ataques",
    question: "¿Qué tipo de ataque intercepta la comunicación entre dos partes sin que lo sepan?",
    options: ["Phishing", "Man-in-the-Middle", "SQL Injection", "Brute Force"],
    answer: 1,
  },
  {
    category: "Criptografía",
    question: "¿Qué algoritmo de cifrado asimétrico es ampliamente usado para HTTPS y firmas digitales?",
    options: ["AES-256", "MD5", "RSA", "SHA-1"],
    answer: 2,
  },
  {
    category: "Redes",
    question: "¿En qué capa del modelo OSI opera un firewall de inspección de paquetes?",
    options: ["Capa 2 (Enlace)", "Capa 3 (Red)", "Capa 5 (Sesión)", "Capa 7 (Aplicación)"],
    answer: 1,
  },
  {
    category: "Ataques",
    question: "¿Cómo se llama el ataque donde se inunda un servidor con tráfico falso hasta dejarlo inoperante?",
    options: ["Ransomware", "Spoofing", "DDoS", "Keylogging"],
    answer: 2,
  },
  {
    category: "Malware",
    question: "¿Qué tipo de malware se disfraza de software legítimo para engañar al usuario?",
    options: ["Worm", "Rootkit", "Troyano", "Spyware"],
    answer: 2,
  },
  {
    category: "Criptografía",
    question: "¿Qué función hash fue oficialmente declarada insegura por colisiones en 2004?",
    options: ["SHA-256", "MD5", "SHA-3", "bcrypt"],
    answer: 1,
  },
  {
    category: "Redes",
    question: "¿Qué protocolo usa una VPN para crear un túnel cifrado entre dos puntos?",
    options: ["HTTP", "FTP", "IPsec", "SMTP"],
    answer: 2,
  },
  {
    category: "OWASP",
    question: "¿Cuál es la vulnerabilidad #1 de OWASP Top 10 2021?",
    options: ["Cross-Site Scripting", "Broken Access Control", "SQL Injection", "Cryptographic Failures"],
    answer: 1,
  },
  {
    category: "Ataques",
    question: "¿Qué técnica usa un atacante para enviar correos falsos imitando entidades confiables?",
    options: ["Pharming", "Vishing", "Phishing", "Tailgating"],
    answer: 2,
  },
  {
    category: "Malware",
    question: "¿Qué tipo de malware cifra los archivos del usuario y pide rescate para recuperarlos?",
    options: ["Adware", "Ransomware", "Botnet", "Rootkit"],
    answer: 1,
  },
  {
    category: "Criptografía",
    question: "¿Qué significa 'salting' en el contexto del almacenamiento de contraseñas?",
    options: [
      "Cifrar la contraseña dos veces",
      "Agregar datos aleatorios antes de hashear",
      "Comprimir la contraseña",
      "Usar claves de 512 bits",
    ],
    answer: 1,
  },
  {
    category: "Redes",
    question: "¿Qué herramienta se usa comúnmente para escanear puertos abiertos en una red?",
    options: ["Wireshark", "Metasploit", "Nmap", "Burp Suite"],
    answer: 2,
  },
  {
    category: "OWASP",
    question: "¿Qué tipo de ataque inserta código SQL malicioso a través de campos de entrada?",
    options: ["XSS", "CSRF", "SQL Injection", "Path Traversal"],
    answer: 2,
  },
  {
    category: "Ataques",
    question: "¿Qué es un 'Zero-Day exploit'?",
    options: [
      "Un ataque que dura exactamente 24 horas",
      "Un exploit que aprovecha una vulnerabilidad desconocida por el fabricante",
      "Un virus que borra archivos al instante",
      "Un ataque DDoS de corta duración",
    ],
    answer: 1,
  },
  {
    category: "Malware",
    question: "¿Qué es un 'keylogger'?",
    options: [
      "Software que bloquea el teclado",
      "Programa que registra las pulsaciones del teclado",
      "Herramienta de cifrado de contraseñas",
      "Antivirus de código abierto",
    ],
    answer: 1,
  },
];

const TOTAL_TIME = 20;
const CATEGORY_COLORS = {
  Ataques: "#f72585",
  Criptografía: "#00f5d4",
  Redes: "#4cc9f0",
  Malware: "#f4a261",
  OWASP: "#7209b7",
};

function shuffleArray(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

export default function TriviaGame() {
  const [screen, setScreen] = useState("home"); // home | game | result
  const [questions, setQuestions] = useState([]);
  const [current, setCurrent] = useState(0);
  const [selected, setSelected] = useState(null);
  const [score, setScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(TOTAL_TIME);
  const [answered, setAnswered] = useState(false);
  const [history, setHistory] = useState([]);
  const [shake, setShake] = useState(false);
  const [pulse, setPulse] = useState(false);

  const startGame = () => {
    const shuffled = shuffleArray(QUESTIONS).slice(0, 8);
    setQuestions(shuffled);
    setCurrent(0);
    setScore(0);
    setSelected(null);
    setAnswered(false);
    setHistory([]);
    setTimeLeft(TOTAL_TIME);
    setScreen("game");
  };

  const handleAnswer = useCallback(
    (idx) => {
      if (answered) return;
      setSelected(idx);
      setAnswered(true);
      const q = questions[current];
      const correct = idx === q.answer;
      if (correct) {
        setScore((s) => s + Math.max(10, timeLeft * 5));
        setPulse(true);
        setTimeout(() => setPulse(false), 600);
      } else {
        setShake(true);
        setTimeout(() => setShake(false), 500);
      }
      setHistory((h) => [...h, { correct, category: q.category }]);
      setTimeout(() => {
        if (current + 1 >= questions.length) {
          setScreen("result");
        } else {
          setCurrent((c) => c + 1);
          setSelected(null);
          setAnswered(false);
          setTimeLeft(TOTAL_TIME);
        }
      }, 1200);
    },
    [answered, current, questions, timeLeft]
  );

  useEffect(() => {
    if (screen !== "game" || answered) return;
    if (timeLeft <= 0) {
      handleAnswer(-1);
      return;
    }
    const t = setTimeout(() => setTimeLeft((v) => v - 1), 1000);
    return () => clearTimeout(t);
  }, [screen, timeLeft, answered, handleAnswer]);

  const correctCount = history.filter((h) => h.correct).length;
  const pct = questions.length ? Math.round((correctCount / questions.length) * 100) : 0;

  const getRank = () => {
    if (pct === 100) return { label: "ELITE HACKER", emoji: "💀" };
    if (pct >= 75) return { label: "RED TEAM PRO", emoji: "🔴" };
    if (pct >= 50) return { label: "ANALISTA SEC", emoji: "🛡️" };
    if (pct >= 25) return { label: "SCRIPT KIDDIE", emoji: "👾" };
    return { label: "NEWBIE", emoji: "🐣" };
  };

  const timerPct = (timeLeft / TOTAL_TIME) * 100;
  const timerColor =
    timeLeft > 10 ? "#00f5d4" : timeLeft > 5 ? "#f4a261" : "#f72585";

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Bebas+Neue&family=DM+Sans:ital,wght@0,300;0,400;0,600;1,300&display=swap');

        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

        body {
          background: #05050f;
          min-height: 100vh;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .root {
          font-family: 'DM Sans', sans-serif;
          background: #05050f;
          min-height: 100vh;
          width: 100%;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 24px 16px;
          position: relative;
          overflow: hidden;
        }

        .bg-grid {
          position: fixed;
          inset: 0;
          background-image:
            linear-gradient(rgba(0,245,212,0.04) 1px, transparent 1px),
            linear-gradient(90deg, rgba(0,245,212,0.04) 1px, transparent 1px);
          background-size: 48px 48px;
          pointer-events: none;
          z-index: 0;
        }

        .bg-glow {
          position: fixed;
          width: 600px;
          height: 600px;
          border-radius: 50%;
          background: radial-gradient(circle, rgba(114,9,183,0.18) 0%, transparent 70%);
          top: -200px;
          right: -200px;
          pointer-events: none;
          z-index: 0;
        }
        .bg-glow2 {
          position: fixed;
          width: 400px;
          height: 400px;
          border-radius: 50%;
          background: radial-gradient(circle, rgba(247,37,133,0.12) 0%, transparent 70%);
          bottom: -100px;
          left: -100px;
          pointer-events: none;
          z-index: 0;
        }

        .card {
          position: relative;
          z-index: 1;
          width: 100%;
          max-width: 560px;
          background: rgba(255,255,255,0.03);
          border: 1px solid rgba(255,255,255,0.08);
          border-radius: 24px;
          padding: 48px 40px;
          backdrop-filter: blur(20px);
          box-shadow: 0 32px 80px rgba(0,0,0,0.6), inset 0 1px 0 rgba(255,255,255,0.06);
        }

        /* HOME */
        .home-badge {
          display: inline-block;
          font-family: 'Bebas Neue', sans-serif;
          font-size: 11px;
          letter-spacing: 4px;
          color: #00f5d4;
          border: 1px solid rgba(0,245,212,0.4);
          border-radius: 100px;
          padding: 6px 16px;
          margin-bottom: 24px;
        }

        .home-title {
          font-family: 'Bebas Neue', sans-serif;
          font-size: clamp(64px, 12vw, 96px);
          line-height: 0.9;
          color: #fff;
          letter-spacing: -2px;
          margin-bottom: 8px;
        }

        .home-title span {
          color: #00f5d4;
          display: block;
        }

        .home-sub {
          color: rgba(255,255,255,0.45);
          font-size: 15px;
          font-weight: 300;
          line-height: 1.6;
          margin-bottom: 40px;
          max-width: 340px;
        }

        .home-stats {
          display: flex;
          gap: 32px;
          margin-bottom: 40px;
        }

        .home-stat {
          display: flex;
          flex-direction: column;
          gap: 4px;
        }

        .home-stat-n {
          font-family: 'Bebas Neue', sans-serif;
          font-size: 32px;
          color: #00f5d4;
          line-height: 1;
        }

        .home-stat-l {
          font-size: 12px;
          color: rgba(255,255,255,0.35);
          letter-spacing: 1px;
          text-transform: uppercase;
        }

        .btn-primary {
          display: flex;
          align-items: center;
          gap: 12px;
          background: #00f5d4;
          color: #05050f;
          border: none;
          border-radius: 14px;
          padding: 18px 32px;
          font-family: 'Bebas Neue', sans-serif;
          font-size: 20px;
          letter-spacing: 2px;
          cursor: pointer;
          transition: all 0.2s;
          width: 100%;
          justify-content: center;
        }

        .btn-primary:hover {
          background: #fff;
          transform: translateY(-2px);
          box-shadow: 0 12px 40px rgba(0,245,212,0.3);
        }

        .btn-primary:active { transform: translateY(0); }

        /* GAME */
        .game-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 32px;
        }

        .progress-dots {
          display: flex;
          gap: 6px;
          flex-wrap: wrap;
          max-width: 220px;
        }

        .dot {
          width: 8px;
          height: 8px;
          border-radius: 50%;
          background: rgba(255,255,255,0.12);
          transition: background 0.3s;
        }

        .dot.done-correct { background: #00f5d4; }
        .dot.done-wrong { background: #f72585; }
        .dot.current {
          background: rgba(255,255,255,0.5);
          box-shadow: 0 0 8px rgba(255,255,255,0.4);
        }

        .score-badge {
          display: flex;
          flex-direction: column;
          align-items: flex-end;
        }

        .score-label {
          font-size: 10px;
          letter-spacing: 2px;
          text-transform: uppercase;
          color: rgba(255,255,255,0.35);
        }

        .score-val {
          font-family: 'Bebas Neue', sans-serif;
          font-size: 28px;
          color: #00f5d4;
          line-height: 1;
          transition: transform 0.3s;
        }

        .score-val.pulse {
          transform: scale(1.3);
          color: #fff;
        }

        .category-chip {
          display: inline-block;
          font-size: 11px;
          letter-spacing: 2px;
          text-transform: uppercase;
          border-radius: 100px;
          padding: 5px 14px;
          margin-bottom: 16px;
          font-weight: 600;
        }

        .q-number {
          font-family: 'Bebas Neue', sans-serif;
          font-size: 13px;
          letter-spacing: 3px;
          color: rgba(255,255,255,0.3);
          margin-bottom: 8px;
        }

        .q-text {
          font-size: clamp(18px, 4vw, 24px);
          font-weight: 600;
          color: #fff;
          line-height: 1.35;
          margin-bottom: 32px;
          min-height: 80px;
        }

        .timer-bar-wrap {
          position: relative;
          height: 4px;
          background: rgba(255,255,255,0.08);
          border-radius: 99px;
          margin-bottom: 32px;
          overflow: hidden;
        }

        .timer-bar {
          position: absolute;
          left: 0;
          top: 0;
          height: 100%;
          border-radius: 99px;
          transition: width 1s linear, background 0.5s;
        }

        .timer-count {
          position: absolute;
          right: 0;
          top: -20px;
          font-family: 'Bebas Neue', sans-serif;
          font-size: 15px;
        }

        .options {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 12px;
        }

        .option-btn {
          position: relative;
          background: rgba(255,255,255,0.04);
          border: 1px solid rgba(255,255,255,0.1);
          border-radius: 14px;
          padding: 16px 18px;
          color: rgba(255,255,255,0.75);
          font-family: 'DM Sans', sans-serif;
          font-size: 14px;
          font-weight: 400;
          cursor: pointer;
          text-align: left;
          transition: all 0.2s;
          min-height: 64px;
          display: flex;
          align-items: center;
          gap: 10px;
        }

        .option-btn:hover:not(:disabled) {
          border-color: rgba(255,255,255,0.3);
          background: rgba(255,255,255,0.08);
          color: #fff;
          transform: translateY(-1px);
        }

        .option-btn:disabled { cursor: default; }

        .option-btn.correct {
          background: rgba(0,245,212,0.15);
          border-color: #00f5d4;
          color: #00f5d4;
        }

        .option-btn.wrong {
          background: rgba(247,37,133,0.15);
          border-color: #f72585;
          color: #f72585;
        }

        .option-btn.neutral {
          opacity: 0.4;
        }

        .option-letter {
          font-family: 'Bebas Neue', sans-serif;
          font-size: 16px;
          opacity: 0.4;
          min-width: 16px;
        }

        .shake { animation: shakeAnim 0.5s ease; }
        @keyframes shakeAnim {
          0%,100% { transform: translateX(0); }
          20% { transform: translateX(-8px); }
          40% { transform: translateX(8px); }
          60% { transform: translateX(-6px); }
          80% { transform: translateX(6px); }
        }

        /* RESULT */
        .result-header {
          text-align: center;
          margin-bottom: 40px;
        }

        .result-emoji {
          font-size: 64px;
          margin-bottom: 12px;
          display: block;
        }

        .result-rank {
          font-family: 'Bebas Neue', sans-serif;
          font-size: 56px;
          color: #00f5d4;
          letter-spacing: 4px;
          line-height: 1;
          margin-bottom: 8px;
        }

        .result-sub {
          color: rgba(255,255,255,0.4);
          font-size: 14px;
          font-weight: 300;
        }

        .result-stats {
          display: grid;
          grid-template-columns: 1fr 1fr 1fr;
          gap: 12px;
          margin-bottom: 32px;
        }

        .r-stat {
          background: rgba(255,255,255,0.04);
          border: 1px solid rgba(255,255,255,0.08);
          border-radius: 16px;
          padding: 20px 12px;
          text-align: center;
        }

        .r-stat-n {
          font-family: 'Bebas Neue', sans-serif;
          font-size: 36px;
          color: #fff;
          line-height: 1;
          margin-bottom: 4px;
        }

        .r-stat-l {
          font-size: 11px;
          color: rgba(255,255,255,0.3);
          letter-spacing: 1px;
          text-transform: uppercase;
        }

        .history-grid {
          display: flex;
          flex-wrap: wrap;
          gap: 8px;
          margin-bottom: 32px;
          justify-content: center;
        }

        .h-pill {
          display: flex;
          align-items: center;
          gap: 6px;
          border-radius: 100px;
          padding: 5px 12px;
          font-size: 11px;
          font-weight: 600;
          letter-spacing: 0.5px;
        }

        .h-pill.correct {
          background: rgba(0,245,212,0.12);
          border: 1px solid rgba(0,245,212,0.3);
          color: #00f5d4;
        }

        .h-pill.wrong {
          background: rgba(247,37,133,0.12);
          border: 1px solid rgba(247,37,133,0.3);
          color: #f72585;
        }

        .btn-secondary {
          display: flex;
          align-items: center;
          gap: 10px;
          background: transparent;
          color: rgba(255,255,255,0.5);
          border: 1px solid rgba(255,255,255,0.12);
          border-radius: 14px;
          padding: 16px 28px;
          font-family: 'DM Sans', sans-serif;
          font-size: 14px;
          cursor: pointer;
          transition: all 0.2s;
          width: 100%;
          justify-content: center;
          margin-top: 10px;
        }

        .btn-secondary:hover {
          border-color: rgba(255,255,255,0.3);
          color: #fff;
        }

        @media (max-width: 480px) {
          .card { padding: 32px 24px; }
          .options { grid-template-columns: 1fr; }
          .result-stats { grid-template-columns: 1fr 1fr; }
        }
      `}</style>

      <div className="root">
        <div className="bg-grid" />
        <div className="bg-glow" />
        <div className="bg-glow2" />

        {screen === "home" && (
          <div className="card">
            <div className="home-badge">TRIVIA · CIBERSEGURIDAD</div>
            <h1 className="home-title">
              HACK<span>QUIZ</span>
            </h1>
            <p className="home-sub">
              Pon a prueba tu conocimiento en ataques, malware, criptografía, redes y OWASP. ¿Eres un hacker ético o un novato?
            </p>
            <div className="home-stats">
              <div className="home-stat">
                <span className="home-stat-n">8</span>
                <span className="home-stat-l">preguntas</span>
              </div>
              <div className="home-stat">
                <span className="home-stat-n">20s</span>
                <span className="home-stat-l">por pregunta</span>
              </div>
              <div className="home-stat">
                <span className="home-stat-n">5</span>
                <span className="home-stat-l">categorías</span>
              </div>
            </div>
            <button className="btn-primary" onClick={startGame}>
              COMENZAR JUEGO →
            </button>
          </div>
        )}

        {screen === "game" && questions[current] && (
          <div className={`card ${shake ? "shake" : ""}`}>
            <div className="game-header">
              <div className="progress-dots">
                {questions.map((_, i) => {
                  let cls = "dot";
                  if (i < current) {
                    cls += history[i]?.correct ? " done-correct" : " done-wrong";
                  } else if (i === current) {
                    cls += " current";
                  }
                  return <div key={i} className={cls} />;
                })}
              </div>
              <div className="score-badge">
                <span className="score-label">Puntos</span>
                <span className={`score-val ${pulse ? "pulse" : ""}`}>{score}</span>
              </div>
            </div>

            <div
              className="category-chip"
              style={{
                background: `${CATEGORY_COLORS[questions[current].category] || "#fff"}22`,
                color: CATEGORY_COLORS[questions[current].category] || "#fff",
                border: `1px solid ${CATEGORY_COLORS[questions[current].category] || "#fff"}44`,
              }}
            >
              {questions[current].category}
            </div>

            <div className="q-number">
              PREGUNTA {current + 1} / {questions.length}
            </div>

            <div className="q-text">{questions[current].question}</div>

            <div className="timer-bar-wrap">
              <span className="timer-count" style={{ color: timerColor }}>
                {timeLeft}s
              </span>
              <div
                className="timer-bar"
                style={{
                  width: `${timerPct}%`,
                  background: timerColor,
                  boxShadow: `0 0 12px ${timerColor}88`,
                }}
              />
            </div>

            <div className="options">
              {questions[current].options.map((opt, idx) => {
                let cls = "option-btn";
                if (answered) {
                  if (idx === questions[current].answer) cls += " correct";
                  else if (idx === selected) cls += " wrong";
                  else cls += " neutral";
                }
                return (
                  <button
                    key={idx}
                    className={cls}
                    onClick={() => handleAnswer(idx)}
                    disabled={answered}
                  >
                    <span className="option-letter">
                      {["A", "B", "C", "D"][idx]}
                    </span>
                    {opt}
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {screen === "result" && (
          <div className="card">
            <div className="result-header">
              <span className="result-emoji">{getRank().emoji}</span>
              <div className="result-rank">{getRank().label}</div>
              <div className="result-sub">
                {correctCount} de {questions.length} respuestas correctas
              </div>
            </div>

            <div className="result-stats">
              <div className="r-stat">
                <div className="r-stat-n" style={{ color: "#00f5d4" }}>{score}</div>
                <div className="r-stat-l">puntos</div>
              </div>
              <div className="r-stat">
                <div className="r-stat-n">{pct}%</div>
                <div className="r-stat-l">precisión</div>
              </div>
              <div className="r-stat">
                <div className="r-stat-n" style={{ color: "#f72585" }}>
                  {questions.length - correctCount}
                </div>
                <div className="r-stat-l">errores</div>
              </div>
            </div>

            <div className="history-grid">
              {history.map((h, i) => (
                <div key={i} className={`h-pill ${h.correct ? "correct" : "wrong"}`}>
                  {h.correct ? "✓" : "✗"} {h.category}
                </div>
              ))}
            </div>

            <button className="btn-primary" onClick={startGame}>
              JUGAR DE NUEVO →
            </button>
            <button className="btn-secondary" onClick={() => setScreen("home")}>
              ← Volver al inicio
            </button>
          </div>
        )}
      </div>
    </>
  );
}
