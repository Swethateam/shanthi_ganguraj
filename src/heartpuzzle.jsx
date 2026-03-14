import { useState, useEffect, useRef } from "react";

const imageSrc = "/image/shanthi1.jpeg";

/* shuffle helper */
function shuffleArray(array) {
  const arr = [...array];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

export default function HeartPuzzle({ onComplete }) {
  const [placed, setPlaced] = useState({});
  const [selectedPiece, setSelectedPiece] = useState(null);
  const [pieceSize, setPieceSize] = useState(110);
  const dropRefs = useRef([]);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth <= 480) setPieceSize(90);
      else if (window.innerWidth <= 768) setPieceSize(100);
      else setPieceSize(120);
    };
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const pieces = Array.from({ length: 9 }).map((_, i) => ({
    id: i,
    x: (i % 3) * pieceSize,
    y: Math.floor(i / 3) * pieceSize,
  }));

  const [shuffledPieces] = useState(() => shuffleArray(pieces));

  const isComplete = Object.keys(placed).length === pieces.length;

  const handlePieceTap = (id) => {
    setSelectedPiece(id);
  };

  const handleSlotTap = (index) => {
    if (selectedPiece === null) return;
    if (selectedPiece !== pieces[index].id) return;

    setPlaced((prev) => ({ ...prev, [index]: selectedPiece }));
    setSelectedPiece(null);
  };

  const boardSize = pieceSize * 3;

  return (
    <div style={styles.container}>
      
      {/* KEYFRAME ANIMATION */}
      <style>
        {`
        @keyframes floatHearts {
          0% {
            transform: translateY(0);
            opacity: 0.9;
          }
          100% {
            transform: translateY(-120vh);
            opacity: 0;
          }
        }
        `}
      </style>

      {/* Floating Hearts */}
      <div style={styles.heartsBg}>
        {Array.from({ length: 25 }).map((_, i) => (
          <span
            key={i}
            style={{
              ...styles.heart,
              left: Math.random() * 100 + "%",
              animationDuration: 5 + Math.random() * 5 + "s",
              fontSize: 18 + Math.random() * 20 + "px",
            }}
          >
            ❤
          </span>
        ))}
      </div>

      {!isComplete && <h2 style={styles.title}>Fix the Heart ❤️</h2>}

      {!isComplete && (
        <div
          style={{
            position: "relative",
            width: boardSize,
            height: boardSize,
            marginBottom: 20,
            zIndex: 1,
          }}
        >
          <div
            style={{
              ...styles.board,
              width: boardSize,
              height: boardSize,
            }}
          >
            {pieces.map((piece, index) => (
              <div
                key={index}
                ref={(el) => (dropRefs.current[index] = el)}
                onClick={() => handleSlotTap(index)}
                style={{
                  position: "absolute",
                  left: piece.x,
                  top: piece.y,
                  width: pieceSize,
                  height: pieceSize,
                  border:
                    placed[index] === undefined
                      ? "2px dashed rgba(255,255,255,0.4)"
                      : "none",
                }}
              >
                {placed[index] !== undefined && (
                  <div
                    style={{
                      width: pieceSize,
                      height: pieceSize,
                      backgroundImage: `url(${imageSrc})`,
                      backgroundSize: `${boardSize}px ${boardSize}px`,
                      backgroundPosition: `-${piece.x}px -${piece.y}px`,
                    }}
                  />
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {isComplete && (
        <div style={styles.heartWrapper}>
          <div style={styles.heartPhoto}>
            <img src={imageSrc} style={styles.heartImage} />
          </div>

          <h1 style={styles.loveText}>You completed my heart 💖</h1>

          <button style={styles.nextBtn} onClick={onComplete}>
            Next →
          </button>
        </div>
      )}

      {!isComplete && (
        <div style={styles.piecesRow}>
          {shuffledPieces.map(
            (piece) =>
              !Object.values(placed).includes(piece.id) && (
                <div
                  key={piece.id}
                  onClick={() => handlePieceTap(piece.id)}
                  style={{
                    ...styles.pieceBox,
                    width: pieceSize,
                    height: pieceSize,
                    outline:
                      selectedPiece === piece.id
                        ? "3px solid #ff4d88"
                        : "none",
                  }}
                >
                  <div
                    style={{
                      width: pieceSize,
                      height: pieceSize,
                      backgroundImage: `url(${imageSrc})`,
                      backgroundSize: `${boardSize}px ${boardSize}px`,
                      backgroundPosition: `-${piece.x}px -${piece.y}px`,
                    }}
                  />
                </div>
              )
          )}
        </div>
      )}
    </div>
  );
}

const styles = {
  container: {
    minHeight: "100vh",
    background: "radial-gradient(circle at top, #2a0033, #14001a)",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    overflow: "hidden",
    position: "relative",
  },

  heartsBg: {
    position: "absolute",
    width: "100%",
    height: "100%",
    top: 0,
    left: 0,
    overflow: "hidden",
    pointerEvents: "none",
  },

  heart: {
    position: "absolute",
    bottom: "-30px",
    color: "#ff4d88",
    animationName: "floatHearts",
    animationTimingFunction: "linear",
    animationIterationCount: "infinite",
  },

  title: {
    color: "white",
    marginBottom: 20,
    zIndex: 1,
  },

  board: {
    position: "relative",
  },

  piecesRow: {
    display: "flex",
    flexWrap: "wrap",
    gap: 12,
    justifyContent: "center",
    maxWidth: 380,
    zIndex: 1,
  },

  pieceBox: {
    borderRadius: 12,
    overflow: "hidden",
    background: "#000",
    cursor: "pointer",
  },

  heartWrapper: {
    textAlign: "center",
    zIndex: 1,
  },

  heartPhoto: {
    width: 470,
    height: 550,
    overflow: "hidden",
    clipPath:
      "path('M256 464 C256 464 32 320 32 192 C32 112 96 48 176 48 C224 48 256 80 256 80 C256 80 288 48 336 48 C416 48 480 112 480 192 C480 320 256 464 256 464 Z')",
    border: "12px solid #ff4d88",
    boxShadow: "0 0 35px #ff4d88",
    marginBottom: 20,
  },

  heartImage: {
    width: "100%",
    height: "100%",
    objectFit: "cover",
  },

  loveText: {
    color: "white",
    fontSize: 24,
    marginBottom: 15,
  },

  nextBtn: {
    padding: "10px 22px",
    borderRadius: 30,
    border: "none",
    background: "linear-gradient(45deg,#ff4d88,#ff99bb)",
    cursor: "pointer",
  },
};