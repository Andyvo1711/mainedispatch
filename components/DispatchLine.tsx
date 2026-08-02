import { getTodayDispatchLine } from "@/lib/dates";

export default function DispatchLine() {
  const { day, date } = getTodayDispatchLine();

  return (
    <div className="bg-deep-pine text-fog border-b border-pine/60">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-1 py-2 text-[11px] sm:flex-row sm:items-center sm:justify-between sm:text-xs">
          <div className="font-mono tracking-wide flex flex-wrap items-center gap-x-2">
            <span className="text-signal-red">●</span>
            <span>PORTLAND, MAINE</span>
            <span className="text-granite">/</span>
            <span>
              {day}, {date}
            </span>
            <span className="text-granite">/</span>
            <span>STATEWIDE EDITION</span>
          </div>
          <div className="font-mono tracking-wide text-fog/80">
            BANGOR • AUGUSTA • MIDCOAST • DOWNEAST • AROOSTOOK
          </div>
        </div>
      </div>
    </div>
  );
}
