import { Composition } from "remotion";
import { OctopusIntro } from "./OctopusIntro";

export const RemotionRoot = () => {
  return (
    <Composition
      id="OctopusIntro"
      component={OctopusIntro}
      durationInFrames={150}
      fps={30}
      width={1080}
      height={1080}
    />
  );
};
