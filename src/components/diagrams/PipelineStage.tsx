import React from 'react';
import { useCurrentFrame, interpolate } from 'remotion';
import { COLORS } from '../../theme/constants';

type StageState = 'inactive' | 'active' | 'current';

interface PipelineStageProps {
  label: string;
  state: StageState;
  enterFrame?: number;
  width?: number;
}

export const PipelineStage: React.FC<PipelineStageProps> = ({
  label,
  state,
  enterFrame = 0,
  width = 160,
}) => {
  const frame = useCurrentFrame();
  const pulse = state === 'current' ? 0.5 + 0.5 * Math.sin(frame * 0.1) : 0;

  const bgColor =
    state === 'active'
      ? COLORS.greenDim
      : state === 'current'
        ? COLORS.orangeDim
        : 'rgba(255,255,255,0.03)';

  const borderColor =
    state === 'active'
      ? COLORS.green
      : state === 'current'
        ? COLORS.orange
        : COLORS.border;

  const textColor =
    state === 'active'
      ? COLORS.green
      : state === 'current'
        ? COLORS.orange
        : COLORS.textDim;

  const glowAmount = state === 'current' ? 15 + pulse * 10 : state === 'active' ? 10 : 0;

  const opacity = interpolate(frame, [enterFrame, enterFrame + 15], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <div
      style={{
        width,
        padding: '12px 8px',
        background: bgColor,
        border: `1px solid ${borderColor}`,
        borderRadius: 8,
        textAlign: 'center',
        opacity,
        boxShadow: glowAmount > 0 ? `0 0 ${glowAmount}px ${borderColor}` : 'none',
      }}
    >
      <span style={{ fontSize: 13, fontWeight: 600, color: textColor, fontFamily: "'Inter', sans-serif" }}>
        {label}
      </span>
    </div>
  );
};
