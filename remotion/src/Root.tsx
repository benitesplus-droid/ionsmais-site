import { Composition } from "remotion";
import { PoolVideo } from "./PoolVideo";

export const RemotionRoot = () => (
  <Composition
    id="main"
    component={PoolVideo}
    durationInFrames={300}
    fps={30}
    width={1920}
    height={1080}
  />
);
