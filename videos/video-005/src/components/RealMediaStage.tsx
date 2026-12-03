import React from "react";
import { Img, interpolate, staticFile, useCurrentFrame } from "remotion";
import { FONT_FAMILY, PALETTE, smootherStep } from "../timeline";

export const RealMediaStage: React.FC = () => {
  const frame = useCurrentFrame();

  // Scene 1: Real Human Yawn Chain (f0 - f248)
  if (frame < 252) {
    const p1Alpha = 1 - smootherStep(78, 96, frame);
    const p2Alpha =
      smootherStep(76, 94, frame) * (1 - smootherStep(160, 178, frame));
    const p3Alpha =
      smootherStep(158, 176, frame) * (1 - smootherStep(234, 250, frame));

    const p1Scale = interpolate(frame, [0, 96], [1.04, 1.15], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });
    const p2Scale = interpolate(frame, [76, 178], [1.06, 1.17], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });
    const p3Scale = interpolate(frame, [158, 250], [1.14, 1.03], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });

    const stepIndex = frame < 86 ? 1 : frame < 168 ? 2 : 3;
    const badgeOpacity =
      smootherStep(6, 20, frame) * (1 - smootherStep(230, 246, frame));

    return (
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundColor: PALETTE.bgDarkDeep,
          overflow: "hidden",
        }}
      >
        {p1Alpha > 0.005 && (
          <div style={{ position: "absolute", inset: 0, opacity: p1Alpha }}>
            <Img
              src={staticFile("media/yawn_sueno.jpg")}
              style={{
                width: "100%",
                height: "100%",
                objectFit: "cover",
                objectPosition: "48% 36%",
                transform: `scale(${p1Scale})`,
              }}
            />
          </div>
        )}

        {p2Alpha > 0.005 && (
          <div style={{ position: "absolute", inset: 0, opacity: p2Alpha }}>
            <Img
              src={staticFile("media/yawn_sleepy_man.jpg")}
              style={{
                width: "100%",
                height: "100%",
                objectFit: "cover",
                objectPosition: "56% 32%",
                transform: `scale(${p2Scale})`,
              }}
            />
          </div>
        )}

        {p3Alpha > 0.005 && (
          <div style={{ position: "absolute", inset: 0, opacity: p3Alpha }}>
            <Img
              src={staticFile("media/yawn_social_caucus.jpg")}
              style={{
                width: "100%",
                height: "100%",
                objectFit: "cover",
                objectPosition: "72% 42%",
                transform: `scale(${p3Scale})`,
              }}
            />
          </div>
        )}

        <div
          style={{
            position: "absolute",
            inset: 0,
            background:
              "linear-gradient(180deg, rgba(11,17,30,0.52) 0%, rgba(11,17,30,0.08) 28%, rgba(11,17,30,0.14) 64%, rgba(11,17,30,0.72) 100%)",
          }}
        />

        <div
          style={{
            position: "absolute",
            top: 120,
            left: 84,
            right: 84,
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            opacity: badgeOpacity,
          }}
        >
          <div
            style={{
              backgroundColor: "rgba(15, 23, 42, 0.78)",
              border: "1.5px solid rgba(255, 255, 255, 0.2)",
              borderRadius: 14,
              padding: "10px 20px",
              fontFamily: FONT_FAMILY,
              fontSize: 22,
              fontWeight: 700,
              color: PALETTE.textLight,
              letterSpacing: "0.04em",
            }}
          >
            RANTAI MENGUAP
          </div>
          <div style={{ display: "flex", gap: 10 }}>
            {[1, 2, 3].map((n) => (
              <div
                key={n}
                style={{
                  width: n === stepIndex ? 38 : 14,
                  height: 14,
                  borderRadius: 7,
                  backgroundColor:
                    n === stepIndex
                      ? PALETTE.accentAmber
                      : "rgba(248, 250, 252, 0.35)",
                }}
              />
            ))}
          </div>
        </div>
      </div>
    );
  }

  // Scene 3: Editorial Multi-Photo Collage + MENGUAP MENULAR (f460 - f728)
  if (frame >= 458 && frame < 732) {
    const enter = smootherStep(458, 476, frame);
    const exit = 1 - smootherStep(712, 730, frame);
    const opacity = enter * exit;
    const localF = frame - 465;

    const titleY = interpolate(smootherStep(470, 492, frame), [0, 1], [28, 0]);
    const titleAlpha = smootherStep(470, 490, frame);
    const barProgress = smootherStep(555, 620, frame);
    const drift = interpolate(localF, [0, 255], [0, -24], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });

    const cards = [
      {
        src: "media/yawn_sueno.jpg",
        left: 72,
        top: 290,
        w: 448,
        h: 340,
        delay: 466,
        pos: "50% 35%",
      },
      {
        src: "media/yawn_tired_face.jpg",
        left: 552,
        top: 256,
        w: 456,
        h: 374,
        delay: 474,
        pos: "46% 38%",
      },
      {
        src: "media/yawn_ajawajaa.jpg",
        left: 72,
        top: 662,
        w: 300,
        h: 330,
        delay: 482,
        pos: "42% 35%",
      },
      {
        src: "media/yawn_subway_woman.jpg",
        left: 396,
        top: 662,
        w: 288,
        h: 330,
        delay: 488,
        pos: "42% 28%",
      },
      {
        src: "media/yawn_sleepy_man.jpg",
        left: 708,
        top: 662,
        w: 300,
        h: 330,
        delay: 494,
        pos: "58% 35%",
      },
    ];

    return (
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundColor: PALETTE.bgDark,
          opacity,
          overflow: "hidden",
        }}
      >
        <div
          style={{
            position: "absolute",
            top: 112,
            left: 84,
            right: 84,
            textAlign: "center",
            opacity: titleAlpha,
            transform: `translateY(${titleY}px)`,
          }}
        >
          <div
            style={{
              fontFamily: FONT_FAMILY,
              fontSize: 22,
              fontWeight: 700,
              color: PALETTE.accentAmber,
              letterSpacing: "0.14em",
              marginBottom: 8,
            }}
          >
            FENOMENA SOSIAL-BIOLOGIS
          </div>
          <div
            style={{
              fontFamily: FONT_FAMILY,
              fontSize: 64,
              fontWeight: 900,
              color: PALETTE.textLight,
              letterSpacing: "-0.02em",
              lineHeight: 1.05,
            }}
          >
            MENGUAP MENULAR
          </div>
        </div>

        {cards.map((c, idx) => {
          const cardIn = smootherStep(c.delay, c.delay + 16, frame);
          const cardScale = interpolate(localF, [0, 255], [1.02, 1.09], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          });
          return (
            <div
              key={c.src}
              style={{
                position: "absolute",
                left: c.left,
                top: c.top + drift * (idx % 2 === 0 ? 0.6 : 1.0),
                width: c.w,
                height: c.h,
                borderRadius: 20,
                overflow: "hidden",
                border: "2.5px solid rgba(248, 250, 252, 0.22)",
                boxShadow: "0 18px 40px rgba(0, 0, 0, 0.42)",
                opacity: cardIn,
                transform: `translateY(${(1 - cardIn) * 26}px)`,
              }}
            >
              <Img
                src={staticFile(c.src)}
                style={{
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                  objectPosition: c.pos,
                  transform: `scale(${cardScale})`,
                }}
              />
            </div>
          );
        })}

        <div
          style={{
            position: "absolute",
            top: 1030,
            left: 84,
            right: 84,
            backgroundColor: "rgba(15, 23, 42, 0.88)",
            border: "1.5px solid rgba(255, 255, 255, 0.16)",
            borderRadius: 20,
            padding: "24px 28px",
            opacity: smootherStep(545, 565, frame),
          }}
        >
          <div
            style={{
              fontFamily: FONT_FAMILY,
              fontSize: 22,
              fontWeight: 700,
              color: PALETTE.textMuted,
              marginBottom: 16,
            }}
          >
            Pemicu Utama Berdasarkan Modalitas Sensorik
          </div>

          <div style={{ marginBottom: 14 }}>
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                fontFamily: FONT_FAMILY,
                fontSize: 23,
                fontWeight: 800,
                color: PALETTE.textLight,
                marginBottom: 6,
              }}
            >
              <span>Melihat Gerakan Wajah (Visual)</span>
              <span style={{ color: PALETTE.accentAmber }}>Dominan</span>
            </div>
            <div
              style={{
                height: 16,
                borderRadius: 8,
                backgroundColor: "rgba(255, 255, 255, 0.12)",
                overflow: "hidden",
              }}
            >
              <div
                style={{
                  height: "100%",
                  width: `${barProgress * 88}%`,
                  borderRadius: 8,
                  backgroundColor: PALETTE.accentAmber,
                }}
              />
            </div>
          </div>

          <div>
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                fontFamily: FONT_FAMILY,
                fontSize: 21,
                fontWeight: 600,
                color: PALETTE.textMuted,
                marginBottom: 6,
              }}
            >
              <span>Mendengar Suara Saja (Audio)</span>
              <span>Lebih Lemah</span>
            </div>
            <div
              style={{
                height: 14,
                borderRadius: 7,
                backgroundColor: "rgba(255, 255, 255, 0.12)",
                overflow: "hidden",
              }}
            >
              <div
                style={{
                  height: "100%",
                  width: `${barProgress * 36}%`,
                  borderRadius: 7,
                  backgroundColor: PALETTE.accentTeal,
                }}
              />
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Scene 4 Lead-in: Side-profile Real Photo -> Optical Gaze Tracking -> Zoom into 3D Brain (f715 - f842)
  if (frame >= 715 && frame < 846) {
    const enter = smootherStep(715, 730, frame);
    const exit = 1 - smootherStep(815, 844, frame);
    const zoom = interpolate(frame, [720, 844], [1.05, 1.38], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });
    const scanProgress = smootherStep(736, 808, frame);

    return (
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundColor: PALETTE.bgDarkDeep,
          opacity: enter * exit,
          overflow: "hidden",
        }}
      >
        <Img
          src={staticFile("media/yawn_tired_face.jpg")}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            objectPosition: "44% 40%",
            transform: `scale(${zoom})`,
          }}
        />
        <div
          style={{
            position: "absolute",
            inset: 0,
            background:
              "radial-gradient(circle at 46% 42%, rgba(20,28,43,0.12) 0%, rgba(11,17,30,0.78) 78%)",
          }}
        />
        <svg
          width="1080"
          height="1920"
          viewBox="0 0 1080 1920"
          style={{ position: "absolute", inset: 0 }}
        >
          <circle
            cx="370"
            cy="960"
            r={interpolate(scanProgress, [0, 1], [150, 102])}
            fill="none"
            stroke={PALETTE.accentTeal}
            strokeWidth="3.5"
            strokeDasharray="14 10"
            opacity={0.85 * scanProgress}
          />
          <path
            d="M 370 960 Q 505 830 615 745"
            fill="none"
            stroke={PALETTE.accentAmber}
            strokeWidth="4"
            strokeLinecap="round"
            strokeDasharray="360"
            strokeDashoffset={360 * (1 - scanProgress)}
          />
          <circle
            cx="615"
            cy="745"
            r="10"
            fill={PALETTE.accentAmber}
            opacity={scanProgress}
          />
        </svg>
      </div>
    );
  }

  // Scene 6 Lead-in: Warm Return to Real World (f1268 - f1356)
  if (frame >= 1268 && frame < 1360) {
    const enter = smootherStep(1268, 1286, frame);
    const exit = 1 - smootherStep(1335, 1358, frame);
    const scale = interpolate(frame, [1268, 1358], [1.14, 1.02], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });

    return (
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundColor: PALETTE.bgDarkDeep,
          opacity: enter * exit,
          overflow: "hidden",
        }}
      >
        <Img
          src={staticFile("media/yawn_social_caucus.jpg")}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            objectPosition: "68% 44%",
            transform: `scale(${scale})`,
          }}
        />
        <div
          style={{
            position: "absolute",
            inset: 0,
            background:
              "linear-gradient(180deg, rgba(11,17,30,0.48) 0%, rgba(11,17,30,0.16) 45%, rgba(11,17,30,0.72) 100%)",
          }}
        />
      </div>
    );
  }

  return null;
};
