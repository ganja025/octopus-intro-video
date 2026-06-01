import { AbsoluteFill, Sequence, useCurrentFrame, useVideoConfig, interpolate, Easing } from "remotion";

const FRAME_RATE = 30;
const DURATION = 5 * FRAME_RATE; // 5 segundos

// ── Fondo hacker ──
const Background = () => {
  return (
    <AbsoluteFill style={{
      backgroundColor: "#0a0a0a",
      backgroundImage: "linear-gradient(0deg, transparent 98%, #00ff4122 100%)",
      backgroundSize: "100% 4px",
    }} />
  );
};

// ── Linea de terminal typing ──
const TerminalLine = ({ text, startFrame, color = "#00ff41" }: { text: string; startFrame: number; color?: string }) => {
  const frame = useCurrentFrame();
  const endFrame = Math.max(startFrame + text.length * 2, startFrame + 1);
  const visibleChars = interpolate(
    frame,
    [startFrame, endFrame],
    [0, text.length],
    { extrapolateRight: "clamp", extrapolateLeft: "clamp" }
  );

  return (
    <div style={{
      fontFamily: "monospace",
      fontSize: 28,
      color,
      padding: "8px 0",
      opacity: frame >= startFrame ? 1 : 0,
    }}>
      {text.slice(0, Math.round(visibleChars))}
      {frame >= startFrame && frame < startFrame + text.length * 2 && (
        <span style={{ opacity: Math.sin(frame * 0.3) > 0 ? 1 : 0 }}>_</span>
      )}
    </div>
  );
};

// ── Composición principal ──
export const OctopusIntro = () => {
  const frame = useCurrentFrame();

  const titleOpacity = interpolate(frame, [30, 50], [0, 1], {
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.16, 1, 0.3, 1),
  });

  const titleScale = interpolate(frame, [30, 55], [0.8, 1], {
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.16, 1, 0.3, 1),
  });

  const subtitleOpacity = interpolate(frame, [80, 100], [0, 1], {
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill>
      <Sequence>
        <Background />
      </Sequence>

      {/* Curva scanline superior */}
      <Sequence from={0} durationInFrames={DURATION}>
        <div style={{
          position: "absolute",
          top: 0, left: 0, right: 0,
          height: 2,
          background: "linear-gradient(90deg, transparent, #00ff4144, transparent)",
          transform: `translateX(${interpolate(frame, [0, DURATION], [-200, 1200])}px)`,
        }} />
      </Sequence>

      {/* Contenido terminal */}
      <AbsoluteFill style={{
        justifyContent: "center",
        alignItems: "center",
        padding: "0 80px",
      }}>
        <TerminalLine text="$ whoami" startFrame={5} color="#00ff41" />
        <TerminalLine text="> octopus [OWL kernel v1.0]" startFrame={20} color="#00ff41" />

        <Sequence from={35} durationInFrames={DURATION - 35}>
          <div style={{
            marginTop: 40,
            opacity: titleOpacity,
            transform: `scale(${titleScale})`,
            textAlign: "center",
          }}>
            <div style={{
              fontFamily: "monospace",
              fontSize: 72,
              fontWeight: "bold",
              color: "#00ff41",
              textShadow: "0 0 20px #00ff4166, 0 0 40px #00ff4133",
              letterSpacing: 8,
            }}>
              OCTOPUS
            </div>
          </div>
        </Sequence>

        <Sequence from={70} durationInFrames={DURATION - 70}>
          <div style={{
            textAlign: "center",
            opacity: subtitleOpacity,
            fontFamily: "monospace",
            fontSize: 18,
            color: "#00ff4188",
            letterSpacing: 4,
          }}>
            asistente de terminal · firstattack
          </div>
        </Sequence>

        {/* Barra inferior */}
        <Sequence from={DURATION - 30} durationInFrames={30}>
          <div style={{
            position: "absolute",
            bottom: 60,
            left: "50%",
            transform: "translateX(-50%)",
            opacity: interpolate(frame, [DURATION - 30, DURATION - 15], [0, 1], { extrapolateRight: "clamp" }),
            fontFamily: "monospace",
            fontSize: 14,
            color: "#00ff4144",
          }}>
            kali-linux · hermes-agent · directo y sin paja
          </div>
        </Sequence>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
