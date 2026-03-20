import React from 'react';
import { AbsoluteFill, useCurrentFrame, interpolate } from 'remotion';
import { COLORS } from '../theme/constants';
import { TerminalBlock } from '../components/ui/TerminalBlock';
import { PipelineDiagram } from '../components/diagrams/PipelineDiagram';
import { ServiceIcon } from '../components/diagrams/ServiceIcon';
import { GlowOrb } from '../components/backgrounds/GlowOrb';

export const Scene03_GitPush: React.FC = () => {
  const frame = useCurrentFrame();

  const titleOpacity = interpolate(frame, [0, 20], [0, 1], { extrapolateRight: 'clamp' });

  // Data flow animation: Terminal -> GitHub -> CodePipeline
  const flowProgress = interpolate(frame, [200, 350], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const nodePositions = [
    { x: 200, y: 500, label: 'Terminal', icon: 'terminal' },
    { x: 760, y: 500, label: 'GitHub', icon: 'github' },
    { x: 1320, y: 500, label: 'CodePipeline', icon: 'codepipeline' },
  ];

  return (
    <AbsoluteFill style={{ padding: 80 }}>
      <GlowOrb x={900} y={400} color="rgba(0, 230, 118, 0.03)" size={400} />

      <div style={{ opacity: titleOpacity, marginBottom: 30 }}>
        <h2 style={{ fontSize: 40, fontWeight: 700, color: COLORS.white, fontFamily: "'Inter', sans-serif" }}>
          Step 2: <span style={{ color: COLORS.green }}>Push</span> to Git
        </h2>
        <p style={{ fontSize: 18, color: COLORS.textSecondary, marginTop: 8 }}>
          Git push triggers the deployment pipeline automatically
        </p>
      </div>

      <TerminalBlock
        enterFrame={20}
        width={700}
        title="git"
        lines={[
          { text: 'git add artifacts/ sync-config.yaml', delay: 10 },
          { text: 'git commit -m "Update contact flow v20251026"', delay: 40 },
          { text: '[main 3a7f2b1] Update contact flow v20251026', delay: 75, color: COLORS.green, prefix: '' },
          { text: 'git push origin main', delay: 100 },
          { text: 'Enumerating objects: 12, done.', delay: 130, color: COLORS.textDim, prefix: '' },
          { text: 'To github.com:org/connect-lex-lambda-devops.git', delay: 150, color: COLORS.textDim, prefix: '' },
          { text: '   main -> main', delay: 160, color: COLORS.green, prefix: '' },
        ]}
      />

      {/* Flow nodes */}
      <svg
        width="1920"
        height="200"
        style={{ position: 'absolute', top: 430, left: 0 }}
      >
        {/* Connection lines */}
        {[0, 1].map((i) => {
          const lineProgress = interpolate(
            flowProgress,
            [i * 0.4, i * 0.4 + 0.5],
            [0, 1],
            { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
          );
          const x1 = nodePositions[i].x + 80;
          const x2 = nodePositions[i + 1].x - 10;
          const lineEnd = x1 + (x2 - x1) * lineProgress;

          return (
            <g key={i}>
              <line
                x1={x1}
                y1={70}
                x2={lineEnd}
                y2={70}
                stroke={lineProgress > 0 ? COLORS.orange : COLORS.textDim}
                strokeWidth={2}
                strokeDasharray={lineProgress < 1 ? '6 4' : 'none'}
              />
              {lineProgress >= 1 && (
                <polygon
                  points={`${x2},65 ${x2 + 10},70 ${x2},75`}
                  fill={COLORS.orange}
                />
              )}
              {/* Moving dot */}
              {lineProgress > 0 && lineProgress < 1 && (
                <circle
                  cx={lineEnd}
                  cy={70}
                  r={4}
                  fill={COLORS.orange}
                  style={{ filter: `drop-shadow(0 0 6px ${COLORS.orange})` }}
                />
              )}
            </g>
          );
        })}
      </svg>

      {/* Flow node labels */}
      {nodePositions.map((node, i) => {
        const nodeOpacity = interpolate(
          frame,
          [200 + i * 40, 220 + i * 40],
          [0, 1],
          { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
        );
        return (
          <div
            key={i}
            style={{
              position: 'absolute',
              left: node.x,
              top: node.y,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: 8,
              opacity: nodeOpacity,
            }}
          >
            <div style={{
              width: 64,
              height: 64,
              borderRadius: 12,
              background: COLORS.bgCard,
              border: `1px solid ${COLORS.border}`,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}>
              <ServiceIcon type={node.icon} size={28} />
            </div>
            <span style={{ fontSize: 14, color: COLORS.textPrimary, fontWeight: 500 }}>
              {node.label}
            </span>
          </div>
        );
      })}

      {/* Pipeline diagram at bottom */}
      <div style={{ position: 'absolute', bottom: 80, left: 80, right: 80 }}>
        <PipelineDiagram
          activeStages={frame > 350 ? ['source'] : []}
          currentStage={frame > 350 ? 'source' : undefined}
          enterFrame={340}
        />
      </div>
    </AbsoluteFill>
  );
};
