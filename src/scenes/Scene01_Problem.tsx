import React from 'react';
import { AbsoluteFill, useCurrentFrame, interpolate } from 'remotion';
import { COLORS, ACCOUNTS, SERVICE_TYPES, SAMPLE_ARNS } from '../theme/constants';
import { FlowBlock } from '../components/diagrams/FlowBlock';
import { ArnLabel } from '../components/diagrams/ArnLabel';
import { AccountBox } from '../components/diagrams/AccountBox';
import { GlowOrb } from '../components/backgrounds/GlowOrb';

export const Scene01_Problem: React.FC = () => {
  const frame = useCurrentFrame();

  // Title animation
  const titleOpacity = interpolate(frame, [0, 30], [0, 1], { extrapolateRight: 'clamp' });
  const titleY = interpolate(frame, [0, 30], [30, 0], { extrapolateRight: 'clamp' });

  // Subtitle
  const subOpacity = interpolate(frame, [40, 70], [0, 1], { extrapolateRight: 'clamp' });

  // Problem statement
  const problemOpacity = interpolate(frame, [90, 120], [0, 1], { extrapolateRight: 'clamp' });

  return (
    <AbsoluteFill style={{ padding: 80 }}>
      <GlowOrb x={100} y={200} color="rgba(255, 140, 0, 0.03)" size={400} />
      <GlowOrb x={1400} y={600} color="rgba(68, 138, 255, 0.03)" size={350} />

      {/* Title */}
      <div style={{ opacity: titleOpacity, transform: `translateY(${titleY}px)`, textAlign: 'center', marginBottom: 10 }}>
        <h1 style={{ fontSize: 56, fontWeight: 700, color: COLORS.white, fontFamily: "'Inter', sans-serif", margin: 0 }}>
          Amazon Connect <span style={{ color: COLORS.orange }}>CI/CD Pipeline</span>
        </h1>
      </div>

      <div style={{ opacity: subOpacity, textAlign: 'center', marginBottom: 50 }}>
        <p style={{ fontSize: 22, color: COLORS.textSecondary, fontFamily: "'Inter', sans-serif" }}>
          Automated deployment across 3 AWS accounts with ARN translation
        </p>
      </div>

      {/* Service blocks with sequential glow */}
      <div style={{ opacity: problemOpacity, display: 'flex', justifyContent: 'center', gap: 16, marginBottom: 40, flexWrap: 'wrap' }}>
        {SERVICE_TYPES.map((svc, i) => (
          <FlowBlock
            key={svc.type}
            label={svc.label}
            icon={svc.icon}
            color={svc.color}
            enterFrame={120 + i * 15}
            triggerFrame={200 + i * 40}
            glowDuration={35}
          />
        ))}
      </div>

      {/* ARN examples */}
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8, marginBottom: 40 }}>
        <ArnLabel
          arn={SAMPLE_ARNS.lambda}
          enterFrame={160}
          highlightAccountId
          fontSize={14}
        />
        <ArnLabel
          arn={SAMPLE_ARNS.flow}
          enterFrame={180}
          highlightAccountId
          fontSize={14}
        />
      </div>

      {/* Three account boxes */}
      <div style={{ display: 'flex', justifyContent: 'center', gap: 30, marginTop: 20 }}>
        <AccountBox
          label={ACCOUNTS.dev.label}
          accountId={ACCOUNTS.dev.accountId}
          instanceId={ACCOUNTS.dev.instanceId}
          color={ACCOUNTS.dev.color}
          enterFrame={280}
          width={300}
        />
        <AccountBox
          label={ACCOUNTS.qa.label}
          accountId={ACCOUNTS.qa.accountId}
          instanceId={ACCOUNTS.qa.instanceId}
          color={ACCOUNTS.qa.color}
          enterFrame={310}
          width={300}
        />
        <AccountBox
          label={ACCOUNTS.prod.label}
          accountId={ACCOUNTS.prod.accountId}
          instanceId={ACCOUNTS.prod.instanceId}
          color={ACCOUNTS.prod.color}
          enterFrame={340}
          width={300}
        />
      </div>

      {/* Problem question */}
      {frame > 400 && (
        <div style={{
          textAlign: 'center',
          marginTop: 40,
          opacity: interpolate(frame, [400, 430], [0, 1], { extrapolateRight: 'clamp' }),
        }}>
          <p style={{ fontSize: 26, color: COLORS.orange, fontWeight: 600, fontFamily: "'Inter', sans-serif" }}>
            How do you deploy resources when every ARN changes per account?
          </p>
        </div>
      )}
    </AbsoluteFill>
  );
};
