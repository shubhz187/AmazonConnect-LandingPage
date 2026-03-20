import React from 'react';
import { AbsoluteFill, useCurrentFrame, interpolate, spring, useVideoConfig } from 'remotion';
import { COLORS, ACCOUNTS, SERVICE_TYPES } from '../theme/constants';
import { GlassCard } from '../components/ui/GlassCard';
import { Checkmark } from '../components/ui/Checkmark';
import { PipelineDiagram } from '../components/diagrams/PipelineDiagram';
import { ArnLabel } from '../components/diagrams/ArnLabel';
import { FlowBlock } from '../components/diagrams/FlowBlock';
import { ParticleBurst } from '../components/ui/ParticleBurst';
import { GlowOrb } from '../components/backgrounds/GlowOrb';

export const Scene07_DeployProd: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const titleOpacity = interpolate(frame, [0, 20], [0, 1], { extrapolateRight: 'clamp' });

  const showApproval = frame < 200;
  const showArnTranslation = frame >= 150 && frame < 450;
  const showDeploy = frame >= 400 && frame < 700;
  const showCelebration = frame >= 680;

  const devAccount = ACCOUNTS.dev.accountId;
  const prodAccount = ACCOUNTS.prod.accountId;

  // Approval stamp
  const approvalStamp = spring({
    frame: frame - 80,
    fps,
    config: { damping: 12, mass: 0.8, stiffness: 100 },
  });

  return (
    <AbsoluteFill style={{ padding: 60 }}>
      <GlowOrb x={200} y={600} color="rgba(0, 230, 118, 0.03)" size={400} />

      <div style={{ opacity: titleOpacity, marginBottom: 20 }}>
        <h2 style={{ fontSize: 36, fontWeight: 700, color: COLORS.white, fontFamily: "'Inter', sans-serif" }}>
          Step 6: <span style={{ color: COLORS.green }}>Deploy to Production</span>
        </h2>
      </div>

      {/* Production Approval */}
      {showApproval && (
        <div style={{ display: 'flex', gap: 30, alignItems: 'center', marginBottom: 20 }}>
          <GlassCard enterFrame={20} width={500} padding={20} glowColor="rgba(255, 61, 0, 0.2)">
            <div style={{ fontSize: 16, fontWeight: 600, color: COLORS.red, marginBottom: 8 }}>
              Production Approval Required
            </div>
            <div style={{ fontSize: 13, color: COLORS.textSecondary }}>
              Manual approval gate via SNS email notification.
              QA deployment verified successfully.
            </div>
            <div style={{ fontSize: 12, color: COLORS.textDim, marginTop: 8, fontFamily: "'JetBrains Mono', monospace" }}>
              Pipeline: connect-deployment-pipeline
            </div>
          </GlassCard>

          {frame > 80 && (
            <div style={{
              transform: `scale(${interpolate(approvalStamp, [0, 1], [2, 1])}) rotate(-12deg)`,
              opacity: interpolate(approvalStamp, [0, 1], [0, 1]),
              padding: '14px 28px',
              border: `3px solid ${COLORS.green}`,
              borderRadius: 8,
              color: COLORS.green,
              fontSize: 24,
              fontWeight: 700,
              letterSpacing: 3,
            }}>
              APPROVED
            </div>
          )}
        </div>
      )}

      {/* ARN Translation DEV -> PROD */}
      {showArnTranslation && (
        <div style={{
          opacity: interpolate(frame, [150, 170], [0, 1], { extrapolateRight: 'clamp' }),
          marginBottom: 20,
        }}>
          <div style={{ fontSize: 18, fontWeight: 700, color: COLORS.green, marginBottom: 12 }}>
            ARN Translation: DEV to PROD
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
              <span style={{ fontSize: 12, color: COLORS.orange, width: 60, fontWeight: 600 }}>Lambda</span>
              <ArnLabel
                arn={`arn:aws:lambda:us-east-1:${devAccount}:function:SCCAC-Create`}
                morphTo={`arn:aws:lambda:us-east-1:${prodAccount}:function:SCCAC-Create`}
                morphStartFrame={200}
                morphDuration={50}
                enterFrame={180}
                fontSize={13}
              />
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
              <span style={{ fontSize: 12, color: COLORS.green, width: 60, fontWeight: 600 }}>Flow</span>
              <ArnLabel
                arn={`arn:aws:connect:us-east-1:${devAccount}:instance/da93a450/contact-flow/6c0921ae`}
                morphTo={`arn:aws:connect:us-east-1:${prodAccount}:instance/9540a0b6/contact-flow/6c0921ae`}
                morphStartFrame={240}
                morphDuration={50}
                enterFrame={200}
                fontSize={13}
              />
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
              <span style={{ fontSize: 12, color: COLORS.blue, width: 60, fontWeight: 600 }}>Lex</span>
              <ArnLabel
                arn={`arn:aws:lex:us-east-1:${devAccount}:bot-alias/URM9CKZKS6/TSTALIASID`}
                morphTo={`arn:aws:lex:us-east-1:${prodAccount}:bot-alias/URM9CKZKS6/TSTALIASID`}
                morphStartFrame={280}
                morphDuration={50}
                enterFrame={220}
                fontSize={13}
              />
            </div>
          </div>
        </div>
      )}

      {/* Service deployment */}
      {showDeploy && (
        <div style={{
          opacity: interpolate(frame, [400, 420], [0, 1], { extrapolateRight: 'clamp' }),
        }}>
          <div style={{ fontSize: 15, fontWeight: 600, color: COLORS.white, marginBottom: 12 }}>
            Deploying to Production
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12 }}>
            {SERVICE_TYPES.map((svc, i) => {
              const deployFrame = 430 + i * 35;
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
                  <Checkmark triggerFrame={deployFrame + 25} size={20} />
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Celebration */}
      {showCelebration && (
        <>
          <div style={{
            position: 'absolute',
            top: '40%',
            left: '50%',
            transform: 'translate(-50%, -50%)',
            textAlign: 'center',
            opacity: interpolate(frame, [700, 730], [0, 1], { extrapolateRight: 'clamp' }),
          }}>
            <div style={{ fontSize: 48, fontWeight: 700, color: COLORS.green }}>
              Deployment Complete
            </div>
            <div style={{ fontSize: 20, color: COLORS.textSecondary, marginTop: 10 }}>
              All 6 services deployed to production successfully
            </div>
          </div>
          <ParticleBurst triggerFrame={720} x={960} y={400} count={30} />
          <ParticleBurst triggerFrame={740} x={800} y={380} count={15} />
          <ParticleBurst triggerFrame={750} x={1120} y={420} count={15} />
        </>
      )}

      {/* Pipeline at bottom - all green */}
      <div style={{ position: 'absolute', bottom: 30, left: 60, right: 60 }}>
        <PipelineDiagram
          activeStages={
            frame > 680
              ? ['source', 'build', 'version', 'deployQa', 'approval', 'deployProd']
              : ['source', 'build', 'version', 'deployQa', 'approval']
          }
          currentStage={frame > 680 ? undefined : 'deployProd'}
          enterFrame={0}
        />
      </div>
    </AbsoluteFill>
  );
};
