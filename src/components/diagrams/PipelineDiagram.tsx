import React from 'react';
import { PIPELINE_STAGES, COLORS } from '../../theme/constants';
import { PipelineStage } from './PipelineStage';

interface PipelineDiagramProps {
  activeStages: string[];
  currentStage?: string;
  enterFrame?: number;
  style?: React.CSSProperties;
}

export const PipelineDiagram: React.FC<PipelineDiagramProps> = ({
  activeStages,
  currentStage,
  enterFrame = 0,
  style = {},
}) => {
  return (
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: 0,
        ...style,
      }}
    >
      {PIPELINE_STAGES.map((stage, i) => {
        const isActive = activeStages.includes(stage.id);
        const isCurrent = currentStage === stage.id;
        const state = isCurrent ? 'current' : isActive ? 'active' : 'inactive';

        return (
          <React.Fragment key={stage.id}>
            <PipelineStage
              label={stage.label}
              state={state}
              enterFrame={enterFrame + i * 8}
              width={150}
            />
            {i < PIPELINE_STAGES.length - 1 && (
              <svg width={40} height={20} style={{ flexShrink: 0 }}>
                <line
                  x1={0}
                  y1={10}
                  x2={30}
                  y2={10}
                  stroke={isActive ? COLORS.green : COLORS.textDim}
                  strokeWidth={1.5}
                />
                <polygon
                  points="30,5 40,10 30,15"
                  fill={isActive ? COLORS.green : COLORS.textDim}
                />
              </svg>
            )}
          </React.Fragment>
        );
      })}
    </div>
  );
};
