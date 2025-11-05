"use client";

import dynamic from "next/dynamic";

const ReactPlayer = dynamic(() => import("react-player"), { ssr: false });

const Player = () => (
  <div className="flex md:flex-row sm:flex-col justify-between gap-4 w-[100%] h-[100%]">
    <div className="flex flex-col justify-items-center md:w-[33%] sm:w-[100%] h-[100%] pb-6">
      <div className="player-wrapper ">
        <ReactPlayer
          url="https://www.youtube.com/watch?v=HQ159IBV2lM"
          className="react-player"
          playing={false}
          controls={true}
          width="100%"
          height="100%"
        />
      </div>
      <div className="text-useabl md:text-[1.7em] sm:text-[1.2em] text-center mt-[2%] w-[100%] ">
        <p>S’orienter avec les matières scolaires</p>
      </div>
    </div>

    <div className="flex flex-col justify-items-center md:w-[33%] sm:w-[100%] h-[100%] pb-6">
      <div className="player-wrapper ">
        <ReactPlayer
          url="https://www.youtube.com/watch?v=hAADKM5ngS0"
          className="react-player"
          playing={false}
          controls={true}
          width="100%"
          height="100%"
        />
      </div>
      <div className="text-useabl md:text-[1.7em] sm:text-[1.2em] text-center mt-[2%] w-[100%] ">
        <p>S’orienter avec ses émotions</p>
      </div>
    </div>

    <div className="flex flex-col justify-items-center md:w-[33%] sm:w-[100%] h-[100%] pb-6">
      <div className="player-wrapper ">
        <ReactPlayer
          url="https://www.youtube.com/watch?v=TkZsoY4a6sE"
          className="react-player"
          playing={false}
          controls={true}
          width="100%"
          height="100%"
        />
      </div>
      <div className="text-useabl md:text-[1.7em] sm:text-[1.2em] text-center mt-[2%] w-[100%] ">
        <p>S’orienter avec des passionnés</p>
      </div>
    </div>
  </div>
);

export default Player;
