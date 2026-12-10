
import React from "react";
import {Composition} from "remotion";
import {CatShort} from "./CatShort";

export const RemotionRoot = () => {
  return (
    <Composition
      id="CatShort"
      component={CatShort}
      durationInFrames={600}
      fps={30}
      width={1080}
      height={1920}
    />
  );
};
