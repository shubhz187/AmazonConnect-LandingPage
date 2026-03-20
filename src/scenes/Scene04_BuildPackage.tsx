import React from 'react';
import { AbsoluteFill, useCurrentFrame, interpolate } from 'remotion';
import { COLORS } from '../theme/constants';
import { TerminalBlock } from '../components/ui/TerminalBlock';
import { GlassCard } from '../components/ui/GlassCard';
import { ProgressBar } from '../components/ui/ProgressBar';
import { Checkmark } from '../components/ui/Checkmark';
import { PipelineDiagram } from '../components/diagrams/PipelineDiagram';
import { DynamoDBRow } from '../components/diagrams/DynamoDBRow';
import { S3Bucket } from '../components/diagrams/S3Bucket';
import { ServiceIcon } from '../components/diagrams/ServiceIcon';
import { GlowOrb } from '../components/backgrounds/GlowOrb';

export const Scene04_BuildPackage: React.FC = () => {
  const frame = useCurrentFrame();

  const titleOpacity = interpolate(frame, [0, 20], [0, 1], { extrapolateRight: 'clamp' });

  // Sub-sequences at frame offsets within this scene
  const showMaven = frame >= 0;
  const showDualSource = frame >= 200;
  const showArnExtract = frame >= 400;
  const showS3Upload = frame >= 650;
  const showVersionRecord = frame >= 850;

  return (
    <AbsoluteFill style={{ padding: 60 }}>
      <GlowOrb x={200} y={100} color="rgba(255, 140, 0, 0.03)" size={350} />

      <div style={{ opacity: titleOpacity, marginBottom: 20 }}>
        <h2 style={{ fontSize: 36, fontWeight: 700, color: COLORS.white, fontFamily: "'Inter', sans-serif" }}>
          Step 3: <span style={{ color: COLORS.orange }}>Build & Package</span>
        </h2>
      </div>

      {/* Sub-sequence 1: Maven Build */}
      {showMaven && frame < 250 && (
        <div style={{ display: 'flex', gap: 30, alignItems: 'flex-start' }}>
          <TerminalBlock
            enterFrame={20}
            width={650}
            title="codebuild - build"
            lines={[
              { text: 'mvn -q -f demo/pom.xml -DskipTests package', delay: 10 },
              { text: '[INFO] Building demo 0.0.1-SNAPSHOT', delay: 40, color: COLORS.textDim, prefix: '' },
              { text: '[INFO] --- maven-jar-plugin:3.3.0:jar ---', delay: 70, color: COLORS.textDim, prefix: '' },
              { text: '[INFO] BUILD SUCCESS', delay: 100, color: COLORS.green, prefix: '' },
              { text: 'demo-0.0.1-SNAPSHOT.jar (42 MB)', delay: 130, color: COLORS.orange, prefix: '>' },
            ]}
          />
          <GlassCard enterFrame={40} width={400} padding={24}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 16 }}>
              <ServiceIcon type="codebuild" size={22} />
              <span style={{ fontSize: 16, fontWeight: 600, color: COLORS.white }}>Maven Build</span>
            </div>
            <div style={{ fontSize: 13, color: COLORS.textSecondary, marginBottom: 12 }}>
              Java 21 + Spring Boot 3.2.4
            </div>
            <ProgressBar startFrame={40} duration={120} width={340} />
            <Checkmark triggerFrame={170} size={28} style={{ marginTop: 12 }} />
          </GlassCard>
        </div>
      )}

      {/* Sub-sequence 2: Dual Source Diagram */}
      {showDualSource && frame < 450 && (
        <div style={{
          opacity: interpolate(frame, [200, 220], [0, 1], { extrapolateRight: 'clamp' }),
        }}>
          <div style={{ fontSize: 18, color: COLORS.textSecondary, marginBottom: 20 }}>
            Dual-Source Architecture
          </div>
          <div style={{ display: 'flex', gap: 30, justifyContent: 'center' }}>
            <GlassCard enterFrame={210} width={380} padding={20} glowColor="rgba(0, 230, 118, 0.3)">
              <div style={{ fontSize: 15, fontWeight: 600, color: COLORS.green, marginBottom: 10 }}>
                Git Source (Primary)
              </div>
              <div style={{ fontSize: 13, color: COLORS.textSecondary }}>
                10 artifacts from sync-config.yaml
              </div>
              <div style={{ fontSize: 12, color: COLORS.textDim, marginTop: 8, fontFamily: "'JetBrains Mono', monospace" }}>
                defaultSource: "git"
              </div>
              <Checkmark triggerFrame={280} size={24} style={{ marginTop: 10 }} />
            </GlassCard>

            <div style={{ display: 'flex', alignItems: 'center' }}>
              <span style={{ fontSize: 14, color: COLORS.textDim, fontStyle: 'italic' }}>fallback</span>
              <svg width={60} height={20}>
                <line x1={0} y1={10} x2={50} y2={10} stroke={COLORS.textDim} strokeWidth={1} strokeDasharray="4 3" />
                <polygon points="50,6 60,10 50,14" fill={COLORS.textDim} />
              </svg>
            </div>

            <GlassCard enterFrame={240} width={380} padding={20} glowColor="rgba(68, 138, 255, 0.2)">
              <div style={{ fontSize: 15, fontWeight: 600, color: COLORS.blue, marginBottom: 10 }}>
                AWS API (Fallback)
              </div>
              <div style={{ fontSize: 13, color: COLORS.textSecondary }}>
                Connect, Lex, Lambda APIs
              </div>
              <div style={{ fontSize: 12, color: COLORS.textDim, marginTop: 8, fontFamily: "'JetBrains Mono', monospace" }}>
                fallbackToAws: true
              </div>
            </GlassCard>
          </div>
        </div>
      )}

      {/* Sub-sequence 3: ARN Extraction to DynamoDB */}
      {showArnExtract && frame < 700 && (
        <div style={{
          opacity: interpolate(frame, [400, 420], [0, 1], { extrapolateRight: 'clamp' }),
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 16 }}>
            <ServiceIcon type="dynamodb" size={22} />
            <span style={{ fontSize: 18, color: COLORS.white, fontWeight: 600 }}>
              ARN Extraction to DynamoDB
            </span>
          </div>
          <div style={{ fontSize: 13, color: COLORS.textDim, marginBottom: 12 }}>
            ConnectFlowResourceMapping table - DEV ARNs for translation
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
            <DynamoDBRow
              enterFrame={440}
              fields={[
                { key: 'ContactFlowId', value: '6c0921ae-0a84...' },
                { key: 'Environment', value: 'DEV', highlight: true },
                { key: 'TotalArns', value: '10' },
                { key: 'LastUpdated', value: '2025-10-26T12:00:00Z' },
              ]}
            />
            <DynamoDBRow
              enterFrame={480}
              fields={[
                { key: 'ServiceType', value: 'Lambda' },
                { key: 'OriginalArn', value: 'arn:aws:lambda:...:890742601094:...' },
                { key: 'Status', value: 'mapped', highlight: true },
              ]}
            />
            <DynamoDBRow
              enterFrame={520}
              fields={[
                { key: 'ServiceType', value: 'Lex' },
                { key: 'OriginalArn', value: 'arn:aws:lex:...:890742601094:...' },
                { key: 'Status', value: 'mapped', highlight: true },
              ]}
            />
          </div>
        </div>
      )}

      {/* Sub-sequence 4: ZIP & S3 Upload */}
      {showS3Upload && frame < 900 && (
        <div style={{
          display: 'flex',
          gap: 40,
          opacity: interpolate(frame, [650, 670], [0, 1], { extrapolateRight: 'clamp' }),
        }}>
          <GlassCard enterFrame={660} width={450} padding={20}>
            <div style={{ fontSize: 16, fontWeight: 600, color: COLORS.white, marginBottom: 12 }}>
              Packaging Artifacts
            </div>
            <div style={{ fontSize: 13, color: COLORS.textSecondary, marginBottom: 8 }}>
              6 service types bundled into config-package.zip
            </div>
            <ProgressBar startFrame={680} duration={100} width={400} />
            <Checkmark triggerFrame={790} size={24} style={{ marginTop: 10 }} />
          </GlassCard>

          <S3Bucket
            enterFrame={700}
            filePath="deployment-packages/6c0921ae/qa/v20251026-120000/config-package.zip"
            uploadFrame={780}
            style={{ width: 500 }}
          />
        </div>
      )}

      {/* Sub-sequence 5: Version Record */}
      {showVersionRecord && (
        <div style={{
          opacity: interpolate(frame, [850, 870], [0, 1], { extrapolateRight: 'clamp' }),
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 16 }}>
            <ServiceIcon type="dynamodb" size={22} />
            <span style={{ fontSize: 18, color: COLORS.white, fontWeight: 600 }}>
              Version Recorded
            </span>
          </div>
          <DynamoDBRow
            enterFrame={880}
            fields={[
              { key: 'FlowId', value: '6c0921ae-0a84...' },
              { key: 'Version', value: 'v20251026-120000', highlight: true },
              { key: 'Status', value: 'available' },
              { key: 'S3Key', value: 'deployment-packages/.../config-package.zip' },
            ]}
          />
        </div>
      )}

      {/* Pipeline at bottom */}
      <div style={{ position: 'absolute', bottom: 40, left: 60, right: 60 }}>
        <PipelineDiagram
          activeStages={['source', 'build']}
          currentStage="build"
          enterFrame={0}
        />
      </div>
    </AbsoluteFill>
  );
};
