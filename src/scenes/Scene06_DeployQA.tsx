import React from 'react';
import { AbsoluteFill, useCurrentFrame, interpolate } from 'remotion';
import { COLORS, ACCOUNTS, SERVICE_TYPES } from '../theme/constants';
import { GlassCard } from '../components/ui/GlassCard';
import { Checkmark } from '../components/ui/Checkmark';
import { ProgressBar } from '../components/ui/ProgressBar';
import { PipelineDiagram } from '../components/diagrams/PipelineDiagram';
import { ArnLabel } from '../components/diagrams/ArnLabel';
import { AccountBox } from '../components/diagrams/AccountBox';
import { DynamoDBRow } from '../components/diagrams/DynamoDBRow';
import { ServiceIcon } from '../components/diagrams/ServiceIcon';
import { FlowBlock } from '../components/diagrams/FlowBlock';
import { GlowOrb } from '../components/backgrounds/GlowOrb';

export const Scene06_DeployQA: React.FC = () => {
  const frame = useCurrentFrame();

  const titleOpacity = interpolate(frame, [0, 20], [0, 1], { extrapolateRight: 'clamp' });

  // Sub-sequences
  const showSTS = frame >= 0 && frame < 250;
  const showS3Download = frame >= 200 && frame < 400;
  const showArnTranslation = frame >= 350 && frame < 600;
  const showServiceDeploy = frame >= 550 && frame < 900;
  const showTracking = frame >= 850;

  // ARN translation data
  const devAccount = ACCOUNTS.dev.accountId;
  const qaAccount = ACCOUNTS.qa.accountId;

  return (
    <AbsoluteFill style={{ padding: 60 }}>
      <GlowOrb x={1400} y={200} color="rgba(255, 140, 0, 0.03)" size={400} />

      <div style={{ opacity: titleOpacity, marginBottom: 16 }}>
        <h2 style={{ fontSize: 36, fontWeight: 700, color: COLORS.white, fontFamily: "'Inter', sans-serif" }}>
          Step 5: <span style={{ color: COLORS.orange }}>Deploy to QA</span>
        </h2>
      </div>

      {/* STS AssumeRole */}
      {showSTS && (
        <div style={{
          display: 'flex',
          gap: 30,
          alignItems: 'center',
          opacity: interpolate(frame, [10, 30], [0, 1], { extrapolateRight: 'clamp' }),
          marginBottom: 20,
        }}>
          <AccountBox
            label="DevOps"
            accountId="252220718455"
            color={COLORS.blue}
            enterFrame={20}
            width={280}
          >
            <div style={{ fontSize: 12, color: COLORS.textDim }}>CodeBuild execution</div>
          </AccountBox>

          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4 }}>
            <ServiceIcon type="lock" size={20} />
            <span style={{ fontSize: 11, color: COLORS.amber, fontWeight: 600 }}>STS AssumeRole</span>
            <svg width={120} height={20}>
              <line x1={0} y1={10} x2={100} y2={10} stroke={COLORS.amber} strokeWidth={1.5} strokeDasharray="6 4" />
              <polygon points="100,6 110,10 100,14" fill={COLORS.amber} />
            </svg>
          </div>

          <AccountBox
            label={ACCOUNTS.qa.label}
            accountId={ACCOUNTS.qa.accountId}
            color={ACCOUNTS.qa.color}
            enterFrame={60}
            width={280}
          >
            <div style={{ fontSize: 11, color: COLORS.textDim, fontFamily: "'JetBrains Mono', monospace" }}>
              CrossAccountPipelineRole
            </div>
          </AccountBox>

          <Checkmark triggerFrame={140} size={28} />
        </div>
      )}

      {/* S3 Download */}
      {showS3Download && (
        <GlassCard
          enterFrame={210}
          width={800}
          padding={20}
          style={{
            marginBottom: 20,
            opacity: interpolate(frame, [200, 220], [0, 1], { extrapolateRight: 'clamp' }),
          }}
        >
          <div style={{ fontSize: 15, fontWeight: 600, color: COLORS.white, marginBottom: 8 }}>
            Download & Unzip Package from S3
          </div>
          <div style={{ fontSize: 12, color: COLORS.orange, fontFamily: "'JetBrains Mono', monospace", marginBottom: 10 }}>
            s3://ci-cd-config-store-demo-us/deployment-packages/.../v20251026-120000/config-package.zip
          </div>
          <ProgressBar startFrame={230} duration={80} width={750} />
          <Checkmark triggerFrame={320} size={22} style={{ marginTop: 8 }} />
        </GlassCard>
      )}

      {/* ARN Translation - KEY VISUAL */}
      {showArnTranslation && (
        <div style={{
          opacity: interpolate(frame, [350, 370], [0, 1], { extrapolateRight: 'clamp' }),
          marginBottom: 20,
        }}>
          <div style={{ fontSize: 18, fontWeight: 700, color: COLORS.orange, marginBottom: 12 }}>
            ARN Translation: DEV to QA
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
              <span style={{ fontSize: 12, color: COLORS.blue, width: 60, fontWeight: 600 }}>Lambda</span>
              <ArnLabel
                arn={`arn:aws:lambda:us-east-1:${devAccount}:function:SCCAC-Create`}
                morphTo={`arn:aws:lambda:us-east-1:${qaAccount}:function:SCCAC-Create`}
                morphStartFrame={400}
                morphDuration={50}
                enterFrame={380}
                fontSize={13}
              />
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
              <span style={{ fontSize: 12, color: COLORS.green, width: 60, fontWeight: 600 }}>Flow</span>
              <ArnLabel
                arn={`arn:aws:connect:us-east-1:${devAccount}:instance/da93a450/contact-flow/6c0921ae`}
                morphTo={`arn:aws:connect:us-east-1:${qaAccount}:instance/183babc4/contact-flow/6c0921ae`}
                morphStartFrame={430}
                morphDuration={50}
                enterFrame={400}
                fontSize={13}
              />
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
              <span style={{ fontSize: 12, color: COLORS.purple, width: 60, fontWeight: 600 }}>Queue</span>
              <ArnLabel
                arn={`arn:aws:connect:us-east-1:${devAccount}:instance/da93a450/queue/f4b30567`}
                morphTo={`arn:aws:connect:us-east-1:${qaAccount}:instance/183babc4/queue/f4b30567`}
                morphStartFrame={460}
                morphDuration={50}
                enterFrame={420}
                fontSize={13}
              />
            </div>
          </div>
        </div>
      )}

      {/* Service deployment in dependency order */}
      {showServiceDeploy && (
        <div style={{
          opacity: interpolate(frame, [550, 570], [0, 1], { extrapolateRight: 'clamp' }),
        }}>
          <div style={{ fontSize: 15, fontWeight: 600, color: COLORS.white, marginBottom: 12 }}>
            Deploying services (dependency order)
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12 }}>
            {SERVICE_TYPES.map((svc, i) => {
              const deployFrame = 600 + i * 40;
              const checkFrame = deployFrame + 30;
              return (
                <div key={svc.type} style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  <FlowBlock
                    label={svc.label}
                    icon={svc.icon}
                    color={svc.color}
                    enterFrame={deployFrame}
                    triggerFrame={deployFrame}
                    glowDuration={25}
                  />
                  <Checkmark triggerFrame={checkFrame} size={20} />
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* DynamoDB Tracking */}
      {showTracking && (
        <div style={{
          opacity: interpolate(frame, [850, 870], [0, 1], { extrapolateRight: 'clamp' }),
          marginTop: 16,
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 8 }}>
            <ServiceIcon type="dynamodb" size={18} />
            <span style={{ fontSize: 14, fontWeight: 600, color: COLORS.white }}>
              Deployment Tracked
            </span>
          </div>
          <DynamoDBRow
            enterFrame={880}
            fields={[
              { key: 'Environment', value: 'QA', highlight: true },
              { key: 'Version', value: 'v20251026-120000' },
              { key: 'Status', value: 'deployed', highlight: true },
              { key: 'Services', value: '6/6 success' },
            ]}
          />
        </div>
      )}

      {/* Pipeline at bottom */}
      <div style={{ position: 'absolute', bottom: 30, left: 60, right: 60 }}>
        <PipelineDiagram
          activeStages={['source', 'build', 'version', 'deployQa']}
          currentStage="deployQa"
          enterFrame={0}
        />
      </div>
    </AbsoluteFill>
  );
};
