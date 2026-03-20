import React from 'react';
import { AbsoluteFill, Series } from 'remotion';
import { CircuitBackground } from './components/backgrounds/CircuitBackground';
import { Scene01_Problem } from './scenes/Scene01_Problem';
import { Scene02_Extraction } from './scenes/Scene02_Extraction';
import { Scene03_GitPush } from './scenes/Scene03_GitPush';
import { Scene04_BuildPackage } from './scenes/Scene04_BuildPackage';
import { Scene05_VersionSelection } from './scenes/Scene05_VersionSelection';
import { Scene06_DeployQA } from './scenes/Scene06_DeployQA';
import { Scene07_DeployProd } from './scenes/Scene07_DeployProd';
import { Scene08_Rollback } from './scenes/Scene08_Rollback';
import { Scene09_BigPicture } from './scenes/Scene09_BigPicture';
import { SCENES } from './theme/constants';

export const DevOpsPipeline: React.FC = () => {
  return (
    <AbsoluteFill>
      <CircuitBackground />
      <Series>
        <Series.Sequence durationInFrames={SCENES.scene01.duration}>
          <Scene01_Problem />
        </Series.Sequence>
        <Series.Sequence durationInFrames={SCENES.scene02.duration}>
          <Scene02_Extraction />
        </Series.Sequence>
        <Series.Sequence durationInFrames={SCENES.scene03.duration}>
          <Scene03_GitPush />
        </Series.Sequence>
        <Series.Sequence durationInFrames={SCENES.scene04.duration}>
          <Scene04_BuildPackage />
        </Series.Sequence>
        <Series.Sequence durationInFrames={SCENES.scene05.duration}>
          <Scene05_VersionSelection />
        </Series.Sequence>
        <Series.Sequence durationInFrames={SCENES.scene06.duration}>
          <Scene06_DeployQA />
        </Series.Sequence>
        <Series.Sequence durationInFrames={SCENES.scene07.duration}>
          <Scene07_DeployProd />
        </Series.Sequence>
        <Series.Sequence durationInFrames={SCENES.scene08.duration}>
          <Scene08_Rollback />
        </Series.Sequence>
        <Series.Sequence durationInFrames={SCENES.scene09.duration}>
          <Scene09_BigPicture />
        </Series.Sequence>
      </Series>
    </AbsoluteFill>
  );
};
