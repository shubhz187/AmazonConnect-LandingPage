import React from 'react';
import { AbsoluteFill, useCurrentFrame, interpolate, spring, useVideoConfig } from 'remotion';
import { COLORS } from '../theme/constants';
import { GlassCard } from '../components/ui/GlassCard';
import { PipelineDiagram } from '../components/diagrams/PipelineDiagram';
import { GlowOrb } from '../components/backgrounds/GlowOrb';

export const Scene05_VersionSelection: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const titleOpacity = interpolate(frame, [0, 20], [0, 1], { extrapolateRight: 'clamp' });

  // Version options
  const versions = [
    { version: 'v20251026-120000', date: 'Oct 26, 2025 12:00 UTC', status: 'latest', selected: true },
    { version: 'v20251025-093000', date: 'Oct 25, 2025 09:30 UTC', status: 'available', selected: false },
    { version: 'v20251024-161500', date: 'Oct 24, 2025 16:15 UTC', status: 'available', selected: false },
  ];

  const approvalStamp = spring({
    frame: frame - 200,
    fps,
    config: { damping: 12, mass: 0.8, stiffness: 100 },
  });

  const stampScale = interpolate(approvalStamp, [0, 1], [2, 1]);
  const stampOpacity = interpolate(approvalStamp, [0, 1], [0, 1]);

  return (
    <AbsoluteFill style={{ padding: 80, display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
      <GlowOrb x={900} y={300} color="rgba(255, 191, 0, 0.04)" size={400} />

      <div style={{ opacity: titleOpacity, marginBottom: 30, textAlign: 'center' }}>
        <h2 style={{ fontSize: 40, fontWeight: 700, color: COLORS.white, fontFamily: "'Inter', sans-serif" }}>
          Step 4: <span style={{ color: COLORS.amber }}>Version Selection</span>
        </h2>
        <p style={{ fontSize: 18, color: COLORS.textSecondary, marginTop: 8 }}>
          SNS notification sent, user selects version to deploy
        </p>
      </div>

      {/* Email notification card */}
      <GlassCard enterFrame={30} width={600} padding={24} style={{ marginBottom: 30 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 12 }}>
          <div style={{ width: 8, height: 8, borderRadius: '50%', background: COLORS.orange }} />
          <span style={{ fontSize: 14, fontWeight: 600, color: COLORS.orange }}>SNS Notification</span>
        </div>
        <div style={{ fontSize: 13, color: COLORS.textSecondary, lineHeight: 1.6 }}>
          New build available for deployment.{'\n'}
          Version: <span style={{ color: COLORS.amber, fontFamily: "'JetBrains Mono', monospace" }}>v20251026-120000</span>{'\n'}
          Flow: <span style={{ color: COLORS.textPrimary, fontFamily: "'JetBrains Mono', monospace" }}>6c0921ae-0a84-4f25-b397-cd1558c16a4c</span>
        </div>
      </GlassCard>

      {/* Version selector */}
      <GlassCard enterFrame={80} width={600} padding={24}>
        <div style={{ fontSize: 14, color: COLORS.textDim, marginBottom: 12, textTransform: 'uppercase', letterSpacing: 1 }}>
          Select Version to Deploy
        </div>
        {versions.map((v, i) => {
          const rowOpacity = interpolate(frame, [100 + i * 15, 110 + i * 15], [0, 1], {
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp',
          });
          const isHighlighted = v.selected && frame > 150;

          return (
            <div
              key={i}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 12,
                padding: '10px 14px',
                background: isHighlighted ? COLORS.orangeDim : 'transparent',
                border: `1px solid ${isHighlighted ? COLORS.orange : COLORS.border}`,
                borderRadius: 8,
                marginBottom: 6,
                opacity: rowOpacity,
              }}
            >
              <div style={{
                width: 16,
                height: 16,
                borderRadius: '50%',
                border: `2px solid ${isHighlighted ? COLORS.orange : COLORS.textDim}`,
                background: isHighlighted ? COLORS.orange : 'transparent',
              }} />
              <div style={{ flex: 1 }}>
                <span style={{ fontSize: 14, fontWeight: 600, color: isHighlighted ? COLORS.orange : COLORS.textPrimary, fontFamily: "'JetBrains Mono', monospace" }}>
                  {v.version}
                </span>
                <span style={{ fontSize: 12, color: COLORS.textDim, marginLeft: 12 }}>{v.date}</span>
              </div>
              {v.status === 'latest' && (
                <span style={{ fontSize: 10, padding: '2px 8px', borderRadius: 4, background: COLORS.greenDim, color: COLORS.green, fontWeight: 600 }}>
                  LATEST
                </span>
              )}
            </div>
          );
        })}
      </GlassCard>

      {/* Approval stamp */}
      {frame > 200 && (
        <div style={{
          position: 'absolute',
          right: 250,
          top: 350,
          transform: `scale(${stampScale}) rotate(-15deg)`,
          opacity: stampOpacity,
          padding: '16px 32px',
          border: `3px solid ${COLORS.green}`,
          borderRadius: 8,
          color: COLORS.green,
          fontSize: 28,
          fontWeight: 700,
          letterSpacing: 4,
        }}>
          APPROVED
        </div>
      )}

      {/* Pipeline at bottom */}
      <div style={{ position: 'absolute', bottom: 60, left: 80, right: 80 }}>
        <PipelineDiagram
          activeStages={['source', 'build', 'version']}
          currentStage="version"
          enterFrame={0}
        />
      </div>
    </AbsoluteFill>
  );
};
