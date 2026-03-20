import React from 'react';
import { AbsoluteFill, useCurrentFrame, interpolate } from 'remotion';
import { COLORS, ROLLBACK_STAGES } from '../theme/constants';
import { GlassCard } from '../components/ui/GlassCard';
import { Checkmark } from '../components/ui/Checkmark';
import { PipelineStage } from '../components/diagrams/PipelineStage';
import { DynamoDBRow } from '../components/diagrams/DynamoDBRow';
import { ServiceIcon } from '../components/diagrams/ServiceIcon';
import { GlowOrb } from '../components/backgrounds/GlowOrb';

const PURGE_ORDER = [
  { type: 'lex', label: 'Lex Bots', reason: 'Referenced by flows' },
  { type: 'queue', label: 'Quick Connects', reason: 'Referenced by queues' },
  { type: 'queue', label: 'Queues', reason: 'Referenced by flows' },
  { type: 'connect-flow', label: 'Contact Flows', reason: 'Core resource' },
  { type: 'prompt', label: 'Prompts', reason: 'Can have references' },
  { type: 'hours', label: 'Hours of Operation', reason: 'Supporting resource' },
  { type: 'lambda', label: 'Lambda Functions', reason: 'Last - flows may reference' },
];

export const Scene08_Rollback: React.FC = () => {
  const frame = useCurrentFrame();

  const titleOpacity = interpolate(frame, [0, 20], [0, 1], { extrapolateRight: 'clamp' });

  const showAlert = frame < 120;
  const showPipeline = frame >= 80 && frame < 250;
  const showVersionSelect = frame >= 200 && frame < 400;
  const showPurge = frame >= 350 && frame < 650;
  const showTimer = frame >= 600;

  // Red alert flash
  const alertFlash = frame < 60 ? Math.sin(frame * 0.3) * 0.3 + 0.3 : 0;

  return (
    <AbsoluteFill style={{ padding: 60 }}>
      <GlowOrb x={200} y={300} color="rgba(255, 61, 0, 0.04)" size={400} />

      {/* Red alert overlay */}
      {frame < 40 && (
        <div style={{
          position: 'absolute',
          inset: 0,
          background: `rgba(255, 61, 0, ${alertFlash})`,
          pointerEvents: 'none',
          zIndex: 10,
        }} />
      )}

      <div style={{ opacity: titleOpacity, marginBottom: 20 }}>
        <h2 style={{ fontSize: 36, fontWeight: 700, color: COLORS.white, fontFamily: "'Inter', sans-serif" }}>
          Emergency: <span style={{ color: COLORS.red }}>Rollback</span>
        </h2>
        <p style={{ fontSize: 16, color: COLORS.textSecondary, marginTop: 6 }}>
          Separate rollback pipeline - no rebuild required
        </p>
      </div>

      {/* Alert card */}
      {showAlert && (
        <GlassCard enterFrame={10} width={600} padding={20} glowColor="rgba(255, 61, 0, 0.3)" style={{ marginBottom: 20 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <div style={{
              width: 32,
              height: 32,
              borderRadius: '50%',
              background: COLORS.redDim,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: 18,
              color: COLORS.red,
              fontWeight: 700,
            }}>!</div>
            <div>
              <div style={{ fontSize: 16, fontWeight: 600, color: COLORS.red }}>Production Issue Detected</div>
              <div style={{ fontSize: 13, color: COLORS.textSecondary }}>
                Initiating rollback pipeline: connect-rollback-pipeline
              </div>
            </div>
          </div>
        </GlassCard>
      )}

      {/* Rollback pipeline stages */}
      {showPipeline && (
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: 0,
          marginBottom: 20,
          opacity: interpolate(frame, [80, 100], [0, 1], { extrapolateRight: 'clamp' }),
        }}>
          {ROLLBACK_STAGES.map((stage, i) => {
            const isActive = frame > 120 + i * 30;
            return (
              <React.Fragment key={stage.id}>
                <PipelineStage
                  label={stage.label}
                  state={isActive ? 'active' : 'inactive'}
                  enterFrame={90 + i * 10}
                  width={200}
                />
                {i < ROLLBACK_STAGES.length - 1 && (
                  <svg width={40} height={20} style={{ flexShrink: 0 }}>
                    <line x1={0} y1={10} x2={30} y2={10} stroke={isActive ? COLORS.red : COLORS.textDim} strokeWidth={1.5} />
                    <polygon points="30,6 40,10 30,14" fill={isActive ? COLORS.red : COLORS.textDim} />
                  </svg>
                )}
              </React.Fragment>
            );
          })}
        </div>
      )}

      {/* Version selection from DynamoDB */}
      {showVersionSelect && (
        <div style={{
          opacity: interpolate(frame, [200, 220], [0, 1], { extrapolateRight: 'clamp' }),
          marginBottom: 20,
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 10 }}>
            <ServiceIcon type="dynamodb" size={18} />
            <span style={{ fontSize: 15, fontWeight: 600, color: COLORS.white }}>
              Select Previous Version
            </span>
          </div>
          <DynamoDBRow
            enterFrame={230}
            fields={[
              { key: 'Version', value: 'v20251025-093000', highlight: true },
              { key: 'Status', value: 'deployed (previous)' },
              { key: 'Environment', value: 'PROD' },
            ]}
          />
          <div style={{ fontSize: 12, color: COLORS.textDim, marginTop: 6, fontFamily: "'JetBrains Mono', monospace" }}>
            SSM: /cicd/rollback/SELECTED_VERSION = v20251025-093000
          </div>
        </div>
      )}

      {/* Purge order */}
      {showPurge && (
        <div style={{
          opacity: interpolate(frame, [350, 370], [0, 1], { extrapolateRight: 'clamp' }),
        }}>
          <div style={{ fontSize: 15, fontWeight: 600, color: COLORS.red, marginBottom: 12 }}>
            Purge Order (Reverse Dependencies)
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
            {PURGE_ORDER.map((item, i) => {
              const itemFrame = 380 + i * 30;
              const itemOpacity = interpolate(frame, [itemFrame, itemFrame + 15], [0, 1], {
                extrapolateLeft: 'clamp',
                extrapolateRight: 'clamp',
              });
              const isDeleted = frame > itemFrame + 25;

              return (
                <div
                  key={i}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 12,
                    opacity: itemOpacity,
                  }}
                >
                  <span style={{ fontSize: 12, color: COLORS.textDim, width: 20, textAlign: 'right' }}>
                    {i + 1}.
                  </span>
                  <div style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 8,
                    padding: '6px 14px',
                    background: isDeleted ? COLORS.redDim : COLORS.bgCard,
                    border: `1px solid ${isDeleted ? COLORS.red : COLORS.border}`,
                    borderRadius: 6,
                    width: 280,
                  }}>
                    <ServiceIcon type={item.type} size={16} />
                    <span style={{
                      fontSize: 13,
                      color: isDeleted ? COLORS.red : COLORS.textPrimary,
                      textDecoration: isDeleted ? 'line-through' : 'none',
                    }}>
                      {item.label}
                    </span>
                  </div>
                  <span style={{ fontSize: 11, color: COLORS.textDim, fontStyle: 'italic' }}>
                    {item.reason}
                  </span>
                  {isDeleted && <Checkmark triggerFrame={itemFrame + 25} size={18} color={COLORS.red} />}
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Timer */}
      {showTimer && (
        <div style={{
          position: 'absolute',
          bottom: 80,
          right: 80,
          opacity: interpolate(frame, [600, 620], [0, 1], { extrapolateRight: 'clamp' }),
          textAlign: 'center',
        }}>
          <div style={{ fontSize: 48, fontWeight: 700, color: COLORS.green, fontFamily: "'JetBrains Mono', monospace" }}>
            5-7 min
          </div>
          <div style={{ fontSize: 14, color: COLORS.textSecondary }}>
            Total rollback time (no rebuild)
          </div>
        </div>
      )}
    </AbsoluteFill>
  );
};
