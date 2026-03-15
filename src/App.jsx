import React, { useRef, useEffect, useState } from "react";
import HeartPuzzle from "./heartpuzzle";
import BookFlip from "./Magazine";
import GiftReveal from "./giftreveal";
import LoveLetter from "./loveletter";



export default function App() {
  const [page, setPage] = useState(0);
  const [code, setCode] = useState("");
  const [revealed, setRevealed] = useState(false);
  const [SECRET, setSECRET] = useState("");
  const canvasRef = useRef(null);
  const bgMusic = useRef(null);
  const [showVideo, setShowVideo] = useState(false);
  const [active, setActive] = useState(0);

  const [unlocked, setUnlocked] = useState(false);
  const [page2Visible, setPage2Visible] = useState(false);

  useEffect(() => {
    const newSecret = Math.random()
      .toString(36)
      .substring(2, 8)
      .toUpperCase();
    setSECRET(newSecret);
  }, []);
  useEffect(() => {
  if (page !== 4) return;

  const timer = setInterval(() => {
    setActive(prev => (prev + 1) % 5);
  }, 2500);

  return () => clearInterval(timer);
}, [page]);


  /* ================= SCRATCH LOGIC ================= */
  useEffect(() => {
    if (!canvasRef.current) return;

    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");

    ctx.globalCompositeOperation = "source-over";

    // BLUE scratch layer (kept)
    ctx.fillStyle = "#1e40af";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.globalCompositeOperation = "destination-out";

    let drawing = false;

    const draw = (e) => {
  if (!drawing) return;

  const rect = canvas.getBoundingClientRect();
  const clientX = e.touches ? e.touches[0].clientX : e.clientX;
  const clientY = e.touches ? e.touches[0].clientY : e.clientY;

  const x = clientX - rect.left;
  const y = clientY - rect.top;

  ctx.beginPath();
  ctx.arc(x, y, 22, 0, Math.PI * 2);
  ctx.fill();
};

    canvas.onmousedown = () => (drawing = true);
  canvas.onmouseup = () => {
  drawing = false;
  setRevealed(true);

  if (bgMusic.current) {
    bgMusic.current.play().catch(()=>{});
  }
};


    canvas.onmousemove = draw;

    canvas.ontouchstart = () => (drawing = true);
canvas.ontouchend = () => {
  drawing = false;
  setRevealed(true);

  if (bgMusic.current) {
    bgMusic.current.play().catch(()=>{});
  }
};
    canvas.ontouchmove = draw;
  }, []);

  /* ================= PAGE 1 ================= */
  if (page === 0) {
    return (
      <div style={styles.bg}>
        <style>{keyframes}</style>
       <audio ref={bgMusic} loop>
  <source src="/audio/bg song.mp3" type="audio/mp3" />
</audio>


        <div style={{ ...styles.bud, left: "8%", top: "65%" }} />
        <div style={{ ...styles.bud, left: "14%", top: "40%", animationDelay: "1.5s" }} />

        <div style={{ ...styles.flower, left: "4%", top: "60%" }} />
        <div style={{ ...styles.flower, left: "18%", top: "25%", animationDelay: "2s" }} />

        {[...Array(10)].map((_, i) => (
          <div
            key={i}
            style={{
              ...styles.petal,
              left: `${i * 10}%`,
              animationDelay: `${i * 1.2}s`,
            }}
          />
        ))}

        <div style={styles.left}>
          <img src="/image/shanthi1.jpeg" alt="portrait" style={styles.portrait} />

          <div
            style={{
              ...styles.scratchBox,
              animation: revealed ? "glow 1.5s infinite" : "none",
            }}
          >
            {/* TEXT ON TOP OF SCRATCH */}
            {!revealed && (
              <span
                style={{
                  position: "absolute",
                  inset: 0,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontWeight: 700,
                  color: "#ffffff",
                  zIndex: 2,
                  pointerEvents: "none",
                }}
              >
                Scratch to reveal 💙
              </span>
            )}

            {/* SECRET AFTER SCRATCH */}
            {revealed && <span style={styles.hiddenCode}>{SECRET}</span>}

            <canvas ref={canvasRef} width={240} height={60} style={styles.canvas} />
          </div>
        </div>

        {revealed && (
          <div style={styles.right}>
            <h2 style={styles.welcome}>Mr. Gangaraj, Welcome Home 💖</h2>
            <h1 style={styles.heading}>A Journey Written in Love</h1>

            <input
              style={styles.input}
              placeholder="Enter the secret"
              value={code}
              onChange={(e) => setCode(e.target.value)}
            />

<button
  style={styles.button}
  onClick={() => {

    if (bgMusic.current) {
      bgMusic.current.play().catch(() => {});
    }

    if (code === SECRET) {
      setPage(1);
    } else {
      alert("Wrong secret! Please try again ❤️");
    }
  }}
>
  See Our Journey ❤️
</button>

          </div>
        )}
      </div>
    );
  }

  /* ================= PAGE 2 ================= */
 /* ================= PAGE 2 ================= */
/* ================= PAGE 2 ================= */
if (page === 1) {
  return (
    <div
      style={{
        ...styles.bg,
        background: "url('/image/BG1.jpg') center/cover no-repeat",
      }}
    >
      <style>{keyframes}</style>

      {/* floating flowers */}
      {[...Array(8)].map((_, i) => (
        <div
          key={i}
          style={{
            ...styles.flower2,
            left: `${i * 12}%`,
            top: `${(i % 3) * 30}%`,
            animationDelay: `${i * 1.2}s`,
          }}
        />
      ))}

      {/* petals */}
      {[...Array(15)].map((_, i) => (
        <div
          key={i}
          style={{
            ...styles.petal,
            left: `${Math.random() * 100}%`,
            animationDelay: `${i}s`,
          }}
        />
      ))}

      {/* ===== LEFT SIDE ===== */}
      <div
        style={{
          flex: 1,
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: 60,
          color: "revert",
          zIndex: 5,
        }}
      >
        {/* QUOTE */}
        <div
          style={{
            fontSize: 36,
            lineHeight: 1.6,
            marginBottom: 40,
            textShadow: "0 0 12px rgba(0,0,0,0.7)",
            animation: "fadeText 1.4s ease forwards",
          }}
        >
          “உன் சிரிப்பு தான்  
          என் வாழ்க்கையின்  
          அழகான பரிசு ❤️”
        </div>

        {/* BUTTON */}
        <button
          style={{
            padding: "16px 45px",
            borderRadius: 50,
            border: "none",
            fontSize: 18,
            background: "#ff4f7b",
            color: "#fff",
            cursor: "pointer",
            width: 220,
            animation: "popGlow 1.8s ease infinite",
            animationDelay: "0.6s",
          }}
          onClick={() => setShowVideo(true)}
        >
          🎁 Surprise
        </button>
      </div>

      {/* ===== RIGHT SIDE ===== */}
      <div
        style={{
          flex: 1,
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          zIndex: 5,
          animation: "slideLove 1.5s ease forwards",
        }}
      >
        <img
          src="/image/SHANTHI 2ND.jpeg"
          alt="memory"
          style={{
            width: 300,
            height: 430,
            borderRadius: 30,
            objectFit: "cover",
            boxShadow: "0 0 50px rgba(255,150,180,0.8)",
          }}
        />
      </div>

      {/* VIDEO OVERLAY */}
      {showVideo && (
        <div
          style={{
            position: "fixed",
            inset: 0,
            background: "#000",
            zIndex: 9999,
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          <video
            src="/video/video.mp4"
            autoPlay
            controls
            onEnded={() => {
              setShowVideo(false);
              setPage(2);
              
            }}
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
            }}
          />
        </div>
      )}
    </div>
  );
}

/* ================= PAGE 3 ================= */
/* ================= PAGE 3 ================= */
/* PAGE 3 */

if(page===2){
return <HeartPuzzle onComplete={()=>setPage(3)} />
}

if(page===3){
return <BookFlip onNext={()=>setPage(4)} />
}

if(page===4){
return <GiftReveal onNext={()=>setPage(5)} />
}

if(page===5){
return <LoveLetter/>
}

}
/* ================= PAGE 5 ================= */
/* ================= PAGE 5 — CINEMATIC LOVE SLIDER ================= */
/* ================= PAGE 5 — CINEMATIC LOVE SLIDER WITH NEXT BUTTON ================= */

/* ================= PAGE 6 — LOVE LOCK GIFT REVEAL ================= */
/* ================= PAGE 6 — LOVE LOCK GIFT REVEAL ================= */


/* ================= ANIMATIONS ================= */
const keyframes = `
@keyframes bloom {
  0% { transform: scale(0.2); opacity: 0; filter: blur(4px); }
  50% { transform: scale(1.1); opacity: 0.8; filter: blur(0); }
  100% { transform: scale(0.9); opacity: 0.6; }
}
@keyframes budToBloom {
  0% { transform: scale(0.2); opacity: 0.2; }
  100% { transform: scale(1); opacity: 0.7; }
}
@keyframes floatPetal {
  from { transform: translateY(60px) rotate(0deg); opacity: 0; }
  to { transform: translateY(-160px) rotate(220deg); opacity: 0; }
}
@keyframes slideLove {
  from { transform: translateX(120px); opacity: 0; }
  to { transform: translateX(0); opacity: 1; }
}
@keyframes glow {
  0% { box-shadow: 0 0 12px rgba(255,180,200,0.4); }
  50% { box-shadow: 0 0 40px rgba(255,180,200,0.9); }
  100% { box-shadow: 0 0 12px rgba(255,180,200,0.4); }
}
@keyframes heartbeat {
  0% { transform: scale(1); }
  50% { transform: scale(1.06); }
  100% { transform: scale(1); }
}
@keyframes photoFloat {
  0% { transform: translateY(0) rotate(-0.5deg); }
  50% { transform: translateY(-12px) rotate(0.5deg); }
  100% { transform: translateY(0) rotate(-0.5deg); }
}
@keyframes slideInWelcome {
  0% { transform: translateX(60px); opacity: 0; }
  100% { transform: translateX(0); opacity: 1; }
}
  @keyframes confettiFall {
  0% { transform: translateY(0) rotate(0deg); opacity: 1; }
  100% { transform: translateY(110vh) rotate(720deg); opacity: 0; }
}
  @keyframes floatHeart {
  from { transform: translateY(0) rotate(45deg); opacity: 1; }
  to { transform: translateY(-110vh) rotate(45deg); opacity: 0; }
}
@keyframes popGlow {
  0% { transform: scale(0.9); box-shadow: 0 0 10px #ff4f7b; opacity: 0.6; }
  50% { transform: scale(1.05); box-shadow: 0 0 35px #ff9ac0; opacity: 1; }
  100% { transform: scale(0.9); box-shadow: 0 0 10px #ff4f7b; opacity: 0.6; }
}
  @keyframes heartPulse {
  0% { transform: scale(1); }
  50% { transform: scale(1.15); }
  100% { transform: scale(1); }
}

@keyframes floatLove {
  from { transform: translateY(0); opacity: 1; }
  to { transform: translateY(-120vh); opacity: 0; }
}

@keyframes softGlow {
  0% { text-shadow: 0 0 10px #ff7aa2; }
  50% { text-shadow: 0 0 35px #ffb3d9; }
  100% { text-shadow: 0 0 10px #ff7aa2; }
}
@keyframes fadeText {
  from { opacity: 0; transform: translateY(10px); }
  to { opacity: 1; transform: translateY(0); }
}

@keyframes gradientFlow {
  0% { background-position: 0% 50%; }
  50% { background-position: 100% 50%; }
  100% { background-position: 0% 50%; }
}
  @keyframes floatFlowers {
  from { transform: translateY(0) rotate(0deg); opacity: 1; }
  to { transform: translateY(-120vh) rotate(360deg); opacity: 0; }
}
@keyframes floatFlowers {
  from { transform: translateY(0) rotate(0deg); opacity: 1; }
  to { transform: translateY(-120vh) rotate(360deg); opacity: 0; }
}

`;

/* ================= STYLES ================= */
const styles = {
  bg: {
  width: "100vw",
  minHeight: "100vh",
  height: "100dvh",   // mobile safe viewport
  background: "linear-gradient(135deg, #1b102a, #4a1c40, #a8326e)",
  display: "flex",
  flexWrap: "wrap",   // mobile wrap
  alignItems: "center",
  justifyContent: "center",
  position: "relative",
  overflow: "hidden",
  fontFamily: "Segoe UI, sans-serif",
},
  flower: {
    position: "absolute",
    width: 160,
    height: 160,
    borderRadius: "50%",
    background: "radial-gradient(circle, #ffd6a5 10%, #ff8fab 45%, transparent 70%)",
    animation: "bloom 9s infinite",
  },

  flower2: {
    position: "absolute",
    width: 160,
    height: 160,
    borderRadius: "50%",
    background: "radial-gradient(circle, #ffb3b3 10%, #ff2e8f 45%, transparent 70%)",
    animation: "bloom 9s infinite",
  },

  bud: {
    position: "absolute",
    width: 40,
    height: 40,
    borderRadius: "50%",
    background: "radial-gradient(circle, #ffb3c6, #ff758f)",
    animation: "budToBloom 6s forwards",
  },

  petal: {
    position: "absolute",
    bottom: 0,
    width: 16,
    height: 16,
    borderRadius: "50%",
    background: "rgba(255,255,255,0.4)",
    animation: "floatPetal 8s infinite",
  },

  left: {
  flex: 1,
  minWidth: 280,
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  justifyContent: "center",
  gap: 24,
  padding: 20,
  zIndex: 2,
},

right: {
  flex: 1,
  minWidth: 280,
  display: "flex",
  flexDirection: "column",
  justifyContent: "center",
  padding: 40,
  color: "#fff",
  animation: "slideLove 1.6s ease",
  zIndex: 2,
},
portrait: {
  width: "clamp(200px, 28vw, 260px)",
  height: "clamp(300px, 40vw, 390px)",
  borderRadius: 30,
  objectFit: "cover",
  boxShadow: "0 40px 80px rgba(0,0,0,0.5), 0 0 40px rgba(255,160,190,0.35)",
  animation: "photoFloat 6s ease-in-out infinite",
},

  scratchBox: {
    position: "relative",
    width: 240,
    height: 60,
    borderRadius: 16,
    background: "#fff",
    overflow: "hidden",
  },

  hiddenCode: {
    position: "absolute",
    inset: 0,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontWeight: 700,
    color: "#ff4f7b",
    letterSpacing: 1,
  },

  canvas: {
    position: "absolute",
    inset: 0,
  },

heading: {
  fontSize: "clamp(28px,4vw,40px)",
  marginBottom: 30,
},
  input: {
    padding: 14,
    background: "transparent",
    border: "none",
    borderBottom: "2px solid rgba(255,255,255,0.7)",
    color: "#fff",
    fontSize: 18,
    marginBottom: 30,
    outline: "none",
  },

  button: {
    padding: 14,
    borderRadius: 40,
    border: "none",
    background: "#ff4f7b",
    color: "#fff",
    fontSize: 16,
    cursor: "pointer",
    width: 260,
    animation: "heartbeat 2s infinite",
  },

  welcome: {
    fontSize: 28,
    marginBottom: 20,
    color: "#fff8f0",
    animation: "slideInWelcome 1.5s ease forwards",
  },
  puzzleBgAnimated: {
  width: "100vw",
  height: "100dvh",        // real visible height
  minHeight: "100vh",
  background: "linear-gradient(270deg,#2b1055,#ff8fb1,#7597de,#ff4f7b)",
  backgroundSize: "600% 600%",
  animation: "gradientFlow 12s ease infinite",
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  justifyContent: "center",
  overflow: "hidden",
  position: "relative",
},

puzzleTitle: {
  color: "#fff",
  fontSize: 36,
  marginBottom: 40,
},
cardColumnTight: {
  display: "flex",
  flexDirection: "column",
  gap: 0,
  margin: 0,
  padding: 0,
  lineHeight: 0,
  fontSize: 0,
},
flipCard: {
  width: 720,
  height: 90,               // lock height (important)
  perspective: 1200,
  cursor: "pointer",
  transformStyle: "preserve-3d",
  transition: "transform 0.8s ease",
  position: "relative",
  margin: 0,
  display: "block",
},

cardFront: {
  position: "absolute",
  width: "100%",
  height: "100%",
  background: "linear-gradient(135deg,#ff7aa2,#ff4f7b)",
  color: "#fff",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  textAlign: "center",
  fontSize: 18,
  fontWeight: 600,
  borderRadius: 0,     // 👈 removes tiny visual gaps
  backfaceVisibility: "hidden",
},

cardBack: {
  position: "absolute",
  width: "100%",
  height: "100%",
  backfaceVisibility: "hidden",
  transform: "rotateY(180deg)",
  backgroundRepeat: "no-repeat",
  borderRadius: 0,     // 👈 removes space illusion
},
nextButton: {
  marginTop: 30,
  padding: "14px 45px",
  borderRadius: 40,
  border: "none",
  fontSize: 18,
  background: "#ff4f7b",
  color: "#fff",
  cursor: "pointer",
},
voiceBg: {
  width: "100vw",
  height: "100vh",
  background: "radial-gradient(circle at top,#ff8fb1,#2b1055)",
  display: "flex",
  flexDirection: "column",
  justifyContent: "center",
  alignItems: "center",
  overflow: "hidden",
  color: "#fff",
},

bigHeart: {
  fontSize: "clamp(80px, 15vw, 120px)", // scales between 80px and 120px
  animation: "heartPulse 1.8s infinite",
  marginBottom: 20,
},

voiceTitle: {
  fontSize: "clamp(28px, 5vw, 42px)",
  animation: "softGlow 2s infinite",
},
voiceText: {
  fontSize: "clamp(16px, 2.5vw, 20px)",
  marginTop: 10,
  opacity: 0.9,
},
loveParticle: {
  position: "absolute",
  bottom: "-10px", // slightly higher than -20 for smaller screens
  width: 14,
  height: 14,
  background: "pink",
  borderRadius: "50%",
  animation: "floatLove 8s linear infinite",
},

};
