import React from 'react';
import { AbsoluteFill, useCurrentFrame, interpolate } from 'remotion';
import { COLORS, ACCOUNTS, SERVICE_TYPES } from '../theme/constants';
import { AccountBox } from '../components/diagrams/AccountBox';
import { ServiceIcon } from '../components/diagrams/ServiceIcon';
import { GlowOrb } from '../components/backgrounds/GlowOrb';

const STATS = [
  { label: 'Service Types', value: '6' },
  { label: 'AWS Accounts', value: '3' },
  { label: 'Deploy Time', value: '~12 min' },
  { label: 'Rollback Time', value: '~6 min' },
  { label: 'DynamoDB Tables', value: '4' },
  { label: 'Pipelines', value: '2' },
];

export const Scene09_BigPicture: React.FC = () => {
  const frame = useCurrentFrame();

  const titleOpacity = interpolate(frame, [0, 30], [0, 1], { extrapolateRight: 'clamp' });
  const showArch = frame >= 30;
  const showStats = frame >= 300;
  const showClosing = frame >= 420;
  const fadeOut = interpolate(frame, [540, 600], [1, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  return (
    <AbsoluteFill style={{ padding: 60, opacity: fadeOut }}>
      <GlowOrb x={960} y={540} color="rgba(255, 140, 0, 0.03)" size={600} />

      <div style={{ opacity: titleOpacity, textAlign: 'center', marginBottom: 30 }}>
        <h2 style={{ fontSize: 40, fontWeight: 700, color: COLORS.white, fontFamily: "'Inter', sans-serif" }}>
          The <span style={{ color: COLORS.orange }}>Big Picture</span>
        </h2>
      </div>

      {/* 3-tier architecture */}
      {showArch && (
        <div style={{
          display: 'flex',
          justifyContent: 'center',
          gap: 30,
          marginBottom: 30,
          opacity: interpolate(frame, [30, 60], [0, 1], { extrapolateRight: 'clamp' }),
        }}>
          {/* DevOps Account */}
          <AccountBox
            label="DevOps"
            accountId="252220718455"
            color={COLORS.blue}
            enterFrame={40}
            width={300}
            height={280}
          >
            <div style={{ display: 'flex', flexDirection: 'column', gap: 6, marginTop: 8 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 12, color: COLORS.textSecondary }}>
                <ServiceIcon type="codepipeline" size={14} /> CodePipeline
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 12, color: COLORS.textSecondary }}>
                <ServiceIcon type="codebuild" size={14} /> CodeBuild
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 12, color: COLORS.textSecondary }}>
                <ServiceIcon type="s3" size={14} /> S3 Artifacts
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 12, color: COLORS.textSecondary }}>
                <ServiceIcon type="dynamodb" size={14} /> DynamoDB (4 tables)
              </div>
            </div>
          </AccountBox>

          {/* Arrows */}
          <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: 40 }}>
            <div style={{ textAlign: 'center' }}>
              <svg width={100} height={30}>
                <line x1={0} y1={15} x2={80} y2={15} stroke={COLORS.orange} strokeWidth={2} />
                <polygon points="80,10 95,15 80,20" fill={COLORS.orange} />
              </svg>
              <div style={{ fontSize: 10, color: COLORS.orange }}>STS AssumeRole</div>
            </div>
            <div style={{ textAlign: 'center' }}>
              <svg width={100} height={30}>
                <line x1={0} y1={15} x2={80} y2={15} stroke={COLORS.green} strokeWidth={2} />
                <polygon points="80,10 95,15 80,20" fill={COLORS.green} />
              </svg>
              <div style={{ fontSize: 10, color: COLORS.green }}>STS AssumeRole</div>
            </div>
          </div>

          {/* Target accounts */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
            <AccountBox
              label={ACCOUNTS.qa.label}
              accountId={ACCOUNTS.qa.accountId}
              instanceId={ACCOUNTS.qa.instanceId}
              color={ACCOUNTS.qa.color}
              enterFrame={80}
              width={300}
              height={120}
            >
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 4, marginTop: 4 }}>
                {SERVICE_TYPES.slice(0, 3).map((svc) => (
                  <span key={svc.type} style={{
                    fontSize: 10,
                    padding: '1px 6px',
                    borderRadius: 3,
                    background: `${svc.color}20`,
                    color: svc.color,
                  }}>
                    {svc.label}
                  </span>
                ))}
              </div>
            </AccountBox>

            <AccountBox
              label={ACCOUNTS.prod.label}
              accountId={ACCOUNTS.prod.accountId}
              instanceId={ACCOUNTS.prod.instanceId}
              color={ACCOUNTS.prod.color}
              enterFrame={120}
              width={300}
              height={120}
            >
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 4, marginTop: 4 }}>
                {SERVICE_TYPES.slice(0, 3).map((svc) => (
                  <span key={svc.type} style={{
                    fontSize: 10,
                    padding: '1px 6px',
                    borderRadius: 3,
                    background: `${svc.color}20`,
                    color: svc.color,
                  }}>
                    {svc.label}
                  </span>
                ))}
              </div>
            </AccountBox>
          </div>

          {/* DEV source */}
          <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
            <div style={{ textAlign: 'center' }}>
              <svg width={80} height={30}>
                <line x1={80} y1={15} x2={10} y2={15} stroke={COLORS.blue} strokeWidth={1.5} strokeDasharray="4 3" />
                <polygon points="10,10 0,15 10,20" fill={COLORS.blue} />
              </svg>
              <div style={{ fontSize: 10, color: COLORS.blue }}>Extract</div>
            </div>
          </div>

          <AccountBox
            label={ACCOUNTS.dev.label}
            accountId={ACCOUNTS.dev.accountId}
            instanceId={ACCOUNTS.dev.instanceId}
            color={ACCOUNTS.dev.color}
            enterFrame={60}
            width={250}
            height={160}
          >
            <div style={{ fontSize: 12, color: COLORS.textSecondary, marginTop: 4 }}>
              Source of Truth
            </div>
          </AccountBox>
        </div>
      )}

      {/* Stats grid */}
      {showStats && (
        <div style={{
          display: 'flex',
          justifyContent: 'center',
          gap: 20,
          marginTop: 10,
          opacity: interpolate(frame, [300, 330], [0, 1], { extrapolateRight: 'clamp' }),
        }}>
          {STATS.map((stat, i) => (
            <div
              key={i}
              style={{
                padding: '14px 20px',
                background: COLORS.bgCard,
                border: `1px solid ${COLORS.border}`,
                borderRadius: 10,
                textAlign: 'center',
                minWidth: 140,
                opacity: interpolate(frame, [310 + i * 10, 320 + i * 10], [0, 1], {
                  extrapolateLeft: 'clamp',
                  extrapolateRight: 'clamp',
                }),
              }}
            >
              <div style={{ fontSize: 28, fontWeight: 700, color: COLORS.orange }}>
                {stat.value}
              </div>
              <div style={{ fontSize: 12, color: COLORS.textSecondary, marginTop: 4 }}>
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Closing title */}
      {showClosing && (
        <div style={{
          textAlign: 'center',
          marginTop: 40,
          opacity: interpolate(frame, [420, 460], [0, 1], { extrapolateRight: 'clamp' }),
        }}>
          <div style={{ fontSize: 44, fontWeight: 700, color: COLORS.white }}>
            Connect <span style={{ color: COLORS.orange }}>CI/CD</span> Pipeline
          </div>
          <div style={{ fontSize: 18, color: COLORS.textSecondary, marginTop: 8 }}>
            Automated. Version-controlled. Cross-account. Rollback-ready.
          </div>
        </div>
      )}
    </AbsoluteFill>
  );
};
