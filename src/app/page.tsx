import { CalendarCard } from "@/features/calendar/components/CalendarCard";
import { FrameBackground } from "@/shared/components/FrameBackground";

export default function Home() {
  return (
    <div className="relative min-h-screen overflow-hidden">
      <FrameBackground />

      <main className="relative z-10 flex min-h-screen w-full items-center justify-center px-3 py-5 sm:px-6 sm:py-6">
        <div className="w-full max-w-[1500px] md:flex md:justify-center lg:justify-end lg:pr-[2.5vw] xl:pr-[4vw] 2xl:pr-[5.5vw]">
          <CalendarCard />
        </div>
      </main>
    </div>
  );
}
