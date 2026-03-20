import React from 'react';
import { AbsoluteFill, useCurrentFrame, interpolate } from 'remotion';
import { COLORS } from '../theme/constants';
import { TerminalBlock } from '../components/ui/TerminalBlock';
import { GlowOrb } from '../components/backgrounds/GlowOrb';

const ARTIFACT_TREE = [
  { indent: 0, name: 'artifacts/', color: COLORS.textPrimary, frame: 150 },
  { indent: 1, name: 'connect/', color: '#00E676', frame: 170, type: 'Contact Flow' },
  { indent: 2, name: '6c0921ae-0a84-4f25-b397-cd1558c16a4c.json', color: COLORS.textSecondary, frame: 185 },
  { indent: 1, name: 'lambda-function/', color: '#FF8C00', frame: 210, type: 'Lambda' },
  { indent: 2, name: 'arn_aws_lambda_...CreateMessagingSession.json', color: COLORS.textSecondary, frame: 225 },
  { indent: 1, name: 'lambda-function-code/', color: '#FF8C00', frame: 250 },
  { indent: 2, name: 'arn_aws_lambda_...CreateMessagingSession.zip', color: COLORS.textSecondary, frame: 265 },
  { indent: 1, name: 'lex-bot-alias-export/', color: '#448AFF', frame: 290, type: 'Lex Bot' },
  { indent: 2, name: 'arn_aws_lex_...URM9CKZKS6_TSTALIASID.zip', color: COLORS.textSecondary, frame: 305 },
  { indent: 1, name: 'connect-queue/', color: '#B388FF', frame: 330, type: 'Queue' },
  { indent: 2, name: 'arn_aws_connect_...queue_f4b30567.json', color: COLORS.textSecondary, frame: 345 },
  { indent: 1, name: 'connect-prompt/', color: '#FFBF00', frame: 370, type: 'Prompt' },
  { indent: 2, name: 'arn_aws_connect_...prompt_d0aae932.json', color: COLORS.textSecondary, frame: 385 },
  { indent: 2, name: 'arn_aws_connect_...prompt_d0aae932.wav', color: COLORS.textDim, frame: 395 },
  { indent: 1, name: 'connect-operating-hours/', color: '#FF6E40', frame: 420, type: 'Hours' },
  { indent: 2, name: 'arn_aws_connect_...operating-hours_c4a3ac02.json', color: COLORS.textSecondary, frame: 435 },
];

export const Scene02_Extraction: React.FC = () => {
  const frame = useCurrentFrame();

  const titleOpacity = interpolate(frame, [0, 20], [0, 1], { extrapolateRight: 'clamp' });

  return (
    <AbsoluteFill style={{ padding: 80 }}>
      <GlowOrb x={1500} y={300} color="rgba(255, 140, 0, 0.03)" size={400} />

      <div style={{ opacity: titleOpacity, marginBottom: 30 }}>
        <h2 style={{ fontSize: 40, fontWeight: 700, color: COLORS.white, fontFamily: "'Inter', sans-serif" }}>
          Step 1: <span style={{ color: COLORS.orange }}>Extract</span> from DEV
        </h2>
        <p style={{ fontSize: 18, color: COLORS.textSecondary, marginTop: 8 }}>
          Dual-source extraction: Git artifacts + AWS API fallback
        </p>
      </div>

      <div style={{ display: 'flex', gap: 40 }}>
        {/* Terminal */}
        <TerminalBlock
          enterFrame={30}
          width={680}
          title="extraction"
          lines={[
            { text: 'java -jar demo.jar dual-extract \\', delay: 20 },
            { text: '  --instanceId da93a450-a1b3... \\', delay: 50, prefix: ' ' },
            { text: '  --sourceEnv dev \\', delay: 70, prefix: ' ' },
            { text: '  --targetEnv qa \\', delay: 85, prefix: ' ' },
            { text: '  --syncConfig sync-config.yaml', delay: 100, prefix: ' ' },
            { text: 'Extracting 6 service types...', delay: 130, color: COLORS.green, prefix: '>' },
            { text: 'Git artifacts validated: 10/10', delay: 145, color: COLORS.green, prefix: '>' },
          ]}
        />

        {/* File tree */}
        <div style={{ flex: 1 }}>
          <div style={{
            padding: 24,
            background: 'rgba(10, 10, 26, 0.95)',
            border: `1px solid ${COLORS.border}`,
            borderRadius: 12,
            opacity: interpolate(frame, [140, 155], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }),
          }}>
            <div style={{ fontSize: 12, color: COLORS.textDim, marginBottom: 12, textTransform: 'uppercase', letterSpacing: 1 }}>
              Artifact Directory
            </div>
            {ARTIFACT_TREE.map((item, i) => {
              const itemOpacity = interpolate(frame, [item.frame, item.frame + 10], [0, 1], {
                extrapolateLeft: 'clamp',
                extrapolateRight: 'clamp',
              });
              const itemX = interpolate(frame, [item.frame, item.frame + 10], [10, 0], {
                extrapolateLeft: 'clamp',
                extrapolateRight: 'clamp',
              });

              return (
                <div
                  key={i}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 8,
                    paddingLeft: item.indent * 20,
                    opacity: itemOpacity,
                    transform: `translateX(${itemX}px)`,
                    marginBottom: 3,
                  }}
                >
                  <span style={{
                    fontSize: 13,
                    fontFamily: "'JetBrains Mono', monospace",
                    color: item.color,
                  }}>
                    {item.indent > 0 ? (item.name.includes('/') ? '' : '') : ''}{item.name}
                  </span>
                  {item.type && (
                    <span style={{
                      fontSize: 10,
                      padding: '1px 6px',
                      borderRadius: 3,
                      background: `${item.color}20`,
                      color: item.color,
                      fontWeight: 600,
                    }}>
                      {item.type}
                    </span>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};
