import "./index.css";
import { Composition } from "remotion";
import { DevOpsPipeline } from "./DevOpsPipeline";
import { Scene01_Problem } from "./scenes/Scene01_Problem";
import { Scene02_Extraction } from "./scenes/Scene02_Extraction";
import { Scene03_GitPush } from "./scenes/Scene03_GitPush";
import { Scene04_BuildPackage } from "./scenes/Scene04_BuildPackage";
import { Scene05_VersionSelection } from "./scenes/Scene05_VersionSelection";
import { Scene06_DeployQA } from "./scenes/Scene06_DeployQA";
import { Scene07_DeployProd } from "./scenes/Scene07_DeployProd";
import { Scene08_Rollback } from "./scenes/Scene08_Rollback";
import { Scene09_BigPicture } from "./scenes/Scene09_BigPicture";
import { TOTAL_FRAMES, FPS, WIDTH, HEIGHT, SCENES } from "./theme/constants";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      {/* Main full composition */}
      <Composition
        id="DevOpsPipeline"
        component={DevOpsPipeline}
        durationInFrames={TOTAL_FRAMES}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
      />

      {/* Individual scene previews */}
      <Composition
        id="Scene01-Problem"
        component={Scene01_Problem}
        durationInFrames={SCENES.scene01.duration}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
      />
      <Composition
        id="Scene02-Extraction"
        component={Scene02_Extraction}
        durationInFrames={SCENES.scene02.duration}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
      />
      <Composition
        id="Scene03-GitPush"
        component={Scene03_GitPush}
        durationInFrames={SCENES.scene03.duration}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
      />
      <Composition
        id="Scene04-BuildPackage"
        component={Scene04_BuildPackage}
        durationInFrames={SCENES.scene04.duration}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
      />
      <Composition
        id="Scene05-VersionSelection"
        component={Scene05_VersionSelection}
        durationInFrames={SCENES.scene05.duration}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
      />
      <Composition
        id="Scene06-DeployQA"
        component={Scene06_DeployQA}
        durationInFrames={SCENES.scene06.duration}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
      />
      <Composition
        id="Scene07-DeployProd"
        component={Scene07_DeployProd}
        durationInFrames={SCENES.scene07.duration}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
      />
      <Composition
        id="Scene08-Rollback"
        component={Scene08_Rollback}
        durationInFrames={SCENES.scene08.duration}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
      />
      <Composition
        id="Scene09-BigPicture"
        component={Scene09_BigPicture}
        durationInFrames={SCENES.scene09.duration}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
      />
    </>
  );
};
