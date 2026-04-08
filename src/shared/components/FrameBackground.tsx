"use client";

const primaryFrame = "/wall-frames/ezgif-frame-001.jpg";
const secondaryFrame = "/wall-frames/ezgif-frame-120.jpg";

export const FrameBackground = () => {
  return (
    <>
      <div
        className="fixed inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url("${primaryFrame}")` }}
      />

      <div className="fixed inset-0 overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-0 animate-[wallCrossfade_14s_ease-in-out_infinite]"
          style={{ backgroundImage: `url("${secondaryFrame}")` }}
        />
      </div>

      <div className="fixed inset-0 bg-[linear-gradient(90deg,rgba(43,31,18,0.16)_0%,rgba(43,31,18,0.04)_30%,rgba(43,31,18,0.2)_100%)]" />
      <div className="fixed inset-0 bg-[radial-gradient(circle_at_12%_20%,rgba(255,255,255,0.08),transparent_40%),radial-gradient(circle_at_75%_80%,rgba(0,0,0,0.16),transparent_48%)]" />
      <div className="fixed inset-0 bg-[#160f08]/14" />
    </>
  );
};

