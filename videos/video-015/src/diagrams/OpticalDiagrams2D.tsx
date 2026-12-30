import React from "react";
import { useCurrentFrame } from "remotion";
import {
  PALETTE,
  SCENES,
  VIDEO_FPS,
  easeOutCubic,
  evalEase,
  getSweepAngleDeg,
  getThicknessSweepNm,
  rangeProgress,
} from "../timeline";
import {
  SPECTRAL_BANDS,
  thinFilmReflectance,
  thinFilmToRgbHex,
  wavelengthToHex,
} from "../three/thinFilmPhysics";

const WaveBox: React.FC<{
  title: string;
  subtitle: string;
  phaseOffset: number;
  accent: string;
  tSec: number;
}> = ({ title, subtitle, phaseOffset, accent, tSec }) => {
  const buildPath = (fn: (u: number) => number): string => {
    const pts: string[] = [];
    for (let i = 0; i <= 60; i++) {
      const u = i / 60;
      const x = 18 + u * 380;
      const y = 52 - fn(u) * 24;
      pts.push(`${i === 0 ? "M" : "L"} ${x.toFixed(1)} ${y.toFixed(1)}`);
    }
    return pts.join(" ");
  };
  const w1 = (u: number) => Math.sin(u * Math.PI * 5 - tSec * 4.5);
  const w2 = (u: number) => Math.sin(u * Math.PI * 5 - tSec * 4.5 + phaseOffset);
  const wSum = (u: number) => (w1(u) + w2(u)) * 0.5;

  return (
    <div
      style={{
        width: 430,
        padding: "14px 18px",
        borderRadius: 16,
        backgroundColor: "rgba(23, 31, 42, 0.94)",
        border: "1.5px solid rgba(244,244,242,0.18)",
      }}
    >
      <div style={{ color: accent, fontSize: 22, fontWeight: 800 }}>{title}</div>
      <div style={{ color: PALETTE.slateMuted, fontSize: 18, fontWeight: 500, marginBottom: 4 }}>
        {subtitle}
      </div>
      <svg width={416} height={104} viewBox="0 0 416 104">
        <line x1="18" y1="52" x2="398" y2="52" stroke="rgba(244,244,242,0.22)" strokeWidth="1.5" strokeDasharray="5 5" />
        <path d={buildPath(w1)} fill="none" stroke="rgba(232,168,56,0.52)" strokeWidth="2.5" />
        <path d={buildPath(w2)} fill="none" stroke="rgba(95,211,184,0.52)" strokeWidth="2.5" />
        <path d={buildPath(wSum)} fill="none" stroke={accent} strokeWidth="4" />
      </svg>
    </div>
  );
};

export const OpticalDiagrams2D: React.FC = () => {
  const frame = useCurrentFrame();
  const tSec = frame / VIDEO_FPS;
  const font = "'Plus Jakarta Sans', 'Segoe UI', system-ui, sans-serif";
  const mono = "'JetBrains Mono', ui-monospace, monospace";

  if (frame >= SCENES.s3Start && frame <= SCENES.s3End) {
    const enter = evalEase(easeOutCubic, rangeProgress(frame, SCENES.s3Start + 18, SCENES.s3Start + 52));
    return (
      <div
        style={{
          position: "absolute",
          top: 158,
          left: 72,
          right: 72,
          opacity: enter,
          transform: `translateY(${(1 - enter) * 14}px)`,
          fontFamily: font,
        }}
      >
        <div
          style={{
            display: "inline-block",
            padding: "9px 18px",
            borderRadius: 10,
            backgroundColor: PALETTE.amber,
            color: "#151A22",
            fontSize: 22,
            fontWeight: 800,
            marginBottom: 10,
          }}
        >
          Rekaman nyata • Tanpa pigmen warna
        </div>
        <div style={{ color: PALETTE.offWhite, fontSize: 44, fontWeight: 800, lineHeight: 1.15 }}>
          Bening, tapi penuh warna
        </div>
      </div>
    );
  }

  if (frame >= SCENES.s4Start && frame <= SCENES.s4End) {
    const enter = evalEase(easeOutCubic, rangeProgress(frame, SCENES.s4Start + 18, SCENES.s4Start + 54));
    return (
      <div style={{ position: "absolute", inset: 0, pointerEvents: "none", opacity: enter, fontFamily: font }}>
        <div style={{ position: "absolute", top: 150, left: 72, right: 72 }}>
          <div style={{ color: PALETTE.amber, fontSize: 21, fontWeight: 700, letterSpacing: "0.04em" }}>
            STRUKTUR FILM SABUN • VISUALISASI PEDAGOGIS
          </div>
          <div style={{ color: PALETTE.offWhite, fontSize: 42, fontWeight: 800, lineHeight: 1.15 }}>
            Lapisan air super tipis
          </div>
        </div>

        <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0 }}>
          <polyline points="690,625 730,484 790,484" fill="none" stroke={PALETTE.amber} strokeWidth="3" />
          <circle cx="690" cy="625" r="7" fill={PALETTE.amber} />
          <rect x="572" y="424" width="398" height="60" rx="12" fill="rgba(15,20,27,0.92)" stroke="rgba(232,168,56,0.45)" strokeWidth="1.5" />
          <text x="950" y="463" textAnchor="end" fill={PALETTE.offWhite} fontSize="24" fontWeight="700" fontFamily={font}>
            Ekor hidrofobik (ke udara)
          </text>

          <rect x="646" y="728" width="324" height="84" rx="12" fill="rgba(15,20,27,0.88)" stroke="rgba(232,168,56,0.45)" strokeWidth="1.5" />
          <polyline points="560,770 646,770" fill="none" stroke={PALETTE.amber} strokeWidth="3" />
          <circle cx="560" cy="770" r="7" fill={PALETTE.amber} />
          <text x="668" y="763" fill={PALETTE.amber} fontSize="24" fontWeight="700" fontFamily={font}>
            Kepala hidrofilik
          </text>
          <text x="668" y="794" fill={PALETTE.slateMuted} fontSize="20" fontWeight="500" fontFamily={font}>
            menghadap ke air
          </text>

          <rect x="612" y="924" width="358" height="84" rx="12" fill="rgba(15,20,27,0.88)" stroke="rgba(118,190,239,0.45)" strokeWidth="1.5" />
          <polyline points="525,865 612,966" fill="none" stroke="#76BEEF" strokeWidth="3" />
          <circle cx="525" cy="865" r="7" fill="#76BEEF" />
          <text x="950" y="958" textAnchor="end" fill="#A4D1F2" fontSize="26" fontWeight="800" fontFamily={font}>
            Inti air (n ≈ 1,33)
          </text>
          <text x="950" y="992" textAnchor="end" fill={PALETTE.slateMuted} fontSize="21" fontWeight="600" fontFamily={mono}>
            ~100–800 nm
          </text>
        </svg>
      </div>
    );
  }

  if (frame >= SCENES.s5Start && frame <= SCENES.s5End) {
    const enter = evalEase(easeOutCubic, rangeProgress(frame, SCENES.s5Start + 14, SCENES.s5Start + 46));
    const showSum = frame >= SCENES.s5Mid - 20;
    const sumIn = evalEase(easeOutCubic, rangeProgress(frame, SCENES.s5Mid - 20, SCENES.s5Mid + 22));

    return (
      <div style={{ position: "absolute", inset: 0, pointerEvents: "none", opacity: enter, fontFamily: font }}>
        <div style={{ position: "absolute", top: 146, left: 72, right: 72, padding: "14px 20px", borderRadius: 16, backgroundColor: "rgba(15,20,27,0.84)" }}>
          <div style={{ color: PALETTE.amber, fontSize: 21, fontWeight: 700, letterSpacing: "0.04em" }}>
            INTERFERENSI DUA PANTULAN • VISUALISASI PEDAGOGIS
          </div>
          <div style={{ color: PALETTE.offWhite, fontSize: 40, fontWeight: 800, lineHeight: 1.15 }}>
            {showSum ? "Menguat atau saling meniadakan" : "Cahaya memantul di dua batas"}
          </div>
        </div>

        <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0 }}>
          <rect x="74" y="458" width="232" height="52" rx="10" fill="rgba(15,20,27,0.88)" />
          <text x="190" y="492" textAnchor="middle" fill={PALETTE.offWhite} fontSize="22" fontWeight="700" fontFamily={font}>
            Cahaya datang
          </text>
          <rect x="650" y="392" width="358" height="78" rx="12" fill="rgba(15,20,27,0.92)" stroke="rgba(232,168,56,0.45)" strokeWidth="1.5" />
          <text x="670" y="426" fill={PALETTE.amber} fontSize="23" fontWeight="800" fontFamily={font}>
            Pantulan 1 (luar)
          </text>
          <text x="670" y="456" fill={PALETTE.amber} fontSize="20" fontWeight="600" fontFamily={mono}>
            geser fase λ/2 (180°)
          </text>
          <rect x="650" y="544" width="358" height="78" rx="12" fill="rgba(15,20,27,0.92)" stroke="rgba(95,211,184,0.45)" strokeWidth="1.5" />
          <text x="670" y="578" fill="#5FD3B8" fontSize="23" fontWeight="800" fontFamily={font}>
            Pantulan 2 (dalam)
          </text>
          <text x="670" y="608" fill="#5FD3B8" fontSize="20" fontWeight="600" fontFamily={mono}>
            tanpa geser fase (0°)
          </text>
        </svg>

        {showSum ? (
          <div
            style={{
              position: "absolute",
              left: 72,
              right: 72,
              top: 935,
              display: "flex",
              flexDirection: "column",
              gap: 12,
              opacity: sumIn,
              transform: `translateY(${(1 - sumIn) * 18}px)`,
            }}
          >
            <WaveBox
              title="Interferensi Konstruktif"
              subtitle="2nd cos θ = (m + 1/2) λ  • warna menguat"
              phaseOffset={0}
              accent="#5FD3B8"
              tSec={tSec}
            />
            <WaveBox
              title="Interferensi Destruktif"
              subtitle="2nd cos θ = m λ  • warna melemah"
              phaseOffset={Math.PI}
              accent={PALETTE.amber}
              tSec={tSec}
            />
          </div>
        ) : (
          <div
            style={{
              position: "absolute",
              left: 72,
              top: 950,
              padding: "14px 20px",
              borderRadius: 14,
              backgroundColor: "rgba(23, 31, 42, 0.92)",
              border: "1.5px solid rgba(244,244,242,0.18)",
            }}
          >
            <div style={{ color: PALETTE.slateMuted, fontSize: 19, fontWeight: 600 }}>
              Selisih lintasan optik
            </div>
            <div style={{ color: PALETTE.offWhite, fontSize: 30, fontWeight: 700, fontFamily: mono }}>
              Δ = 2 · n · d · cos(θ)
            </div>
          </div>
        )}
      </div>
    );
  }

  if (frame >= SCENES.s6Start && frame <= SCENES.s6End) {
    const dNm = getThicknessSweepNm(frame);
    const angle = getSweepAngleDeg(frame);
    const outColor = thinFilmToRgbHex(dNm, angle, 5.8);

    return (
      <div style={{ position: "absolute", inset: 0, pointerEvents: "none", fontFamily: font }}>
        <div style={{ position: "absolute", top: 148, left: 72, right: 72 }}>
          <div style={{ color: PALETTE.amber, fontSize: 21, fontWeight: 700, letterSpacing: "0.04em" }}>
            SIMULASI FISIKA AIRY • n = 1,33
          </div>
          <div style={{ color: PALETTE.offWhite, fontSize: 40, fontWeight: 800, lineHeight: 1.15 }}>
            Tebal film menentukan warna
          </div>
        </div>

        <div
          style={{
            position: "absolute",
            left: 365,
            right: 72,
            top: 990,
            padding: "18px 22px",
            borderRadius: 18,
            backgroundColor: "rgba(23, 31, 42, 0.94)",
            border: "1.5px solid rgba(244,244,242,0.2)",
          }}
        >
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12 }}>
            <div>
              <div style={{ color: PALETTE.slateMuted, fontSize: 18 }}>Ketebalan film</div>
              <div style={{ color: PALETTE.offWhite, fontSize: 36, fontWeight: 800, fontFamily: mono, fontVariantNumeric: "tabular-nums" }}>
                {Math.round(dNm)} nm
              </div>
            </div>
            <div>
              <div style={{ color: PALETTE.slateMuted, fontSize: 18 }}>Sudut pandang</div>
              <div style={{ color: PALETTE.amber, fontSize: 36, fontWeight: 800, fontFamily: mono, fontVariantNumeric: "tabular-nums" }}>
                {Math.round(angle)}°
              </div>
            </div>
            <div
              style={{
                width: 68,
                height: 68,
                borderRadius: 14,
                backgroundColor: outColor,
                border: "2px solid rgba(244,244,242,0.38)",
              }}
              aria-label="Warna pantulan dominan"
            />
          </div>

          <div style={{ display: "flex", alignItems: "flex-end", gap: 10, height: 86, paddingTop: 6 }}>
            {SPECTRAL_BANDS.map((b) => {
              const r = thinFilmReflectance(b.nm, dNm, angle);
              const h = Math.max(8, Math.round((r / 0.082) * 74));
              return (
                <div key={b.nm} style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", gap: 4 }}>
                  <div
                    style={{
                      width: "100%",
                      height: h,
                      borderRadius: 6,
                      backgroundColor: wavelengthToHex(b.nm),
                      opacity: 0.35 + (r / 0.082) * 0.65,
                    }}
                  />
                  <div style={{ fontSize: 14, color: PALETTE.slateMuted, fontFamily: mono }}>
                    {b.nm}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    );
  }

  if (frame >= SCENES.s7Start && frame <= SCENES.s7End) {
    const enter = evalEase(easeOutCubic, rangeProgress(frame, SCENES.s7Start + 12, SCENES.s7Start + 42));
    return (
      <div style={{ position: "absolute", inset: 0, pointerEvents: "none", opacity: enter, fontFamily: font }}>
        <div style={{ position: "absolute", top: 148, left: 72, right: 72 }}>
          <div style={{ color: PALETTE.amber, fontSize: 21, fontWeight: 700, letterSpacing: "0.04em" }}>
            DRAINASE GRAVITASI & ARUS MARANGONI
          </div>
          <div style={{ color: PALETTE.offWhite, fontSize: 40, fontWeight: 800, lineHeight: 1.15 }}>
            Bukan pigmen yang berpindah
          </div>
        </div>
        {frame < SCENES.s7RealStart ? (
          <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0 }}>
            <text x="840" y="540" fill={PALETTE.slateMuted} fontSize="22" fontWeight="700" fontFamily={font}>
              Atas menipis
            </text>
            <line x1="900" y1="565" x2="900" y2="830" stroke={PALETTE.amber} strokeWidth="4" strokeLinecap="round" />
            <polyline points="884,812 900,836 916,812" fill="none" stroke={PALETTE.amber} strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
            <text x="840" y="885" fill={PALETTE.amber} fontSize="22" fontWeight="700" fontFamily={font}>
              Bawah menebal
            </text>
          </svg>
        ) : null}
      </div>
    );
  }

  if (frame >= SCENES.s8Start && frame <= SCENES.s8End) {
    const isPopped = frame >= SCENES.s8PopFrame;
    const enter = evalEase(easeOutCubic, rangeProgress(frame, SCENES.s8Start + 10, SCENES.s8Start + 35));
    return (
      <div style={{ position: "absolute", inset: 0, pointerEvents: "none", opacity: enter, fontFamily: font }}>
        <div style={{ position: "absolute", top: 148, left: 72, right: 72 }}>
          <div style={{ color: PALETTE.amber, fontSize: 21, fontWeight: 700, letterSpacing: "0.04em" }}>
            {isPopped ? "KETIDAKSTABILAN & PECAH" : "BAGIAN PALING TIPIS (< 30 nm)"}
          </div>
          <div style={{ color: PALETTE.offWhite, fontSize: 42, fontWeight: 800, lineHeight: 1.15 }}>
            {isPopped ? "Lapisan runtuh jadi percikan air" : "Black film sebelum pecah"}
          </div>
        </div>
        {!isPopped ? (
          <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0 }}>
            <polyline points="540,485 598,390" fill="none" stroke={PALETTE.amber} strokeWidth="3" />
            <circle cx="540" cy="485" r="7" fill={PALETTE.amber} />
            <rect x="598" y="346" width="372" height="88" rx="12" fill="rgba(15,20,27,0.92)" stroke="rgba(232,168,56,0.45)" strokeWidth="1.5" />
            <text x="950" y="382" textAnchor="end" fill={PALETTE.offWhite} fontSize="24" fontWeight="800" fontFamily={font}>
              Black film lokal (&lt; 30 nm)
            </text>
            <text x="950" y="418" textAnchor="end" fill={PALETTE.slateMuted} fontSize="19" fontWeight="600" fontFamily={font}>
              cahaya tampak saling meniadakan
            </text>
          </svg>
        ) : null}
      </div>
    );
  }

  return null;
};
