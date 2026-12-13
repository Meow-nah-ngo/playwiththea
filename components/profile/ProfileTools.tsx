import { SKILL_TAGS, TOOL_GROUPS } from "./profileData";

export default function ProfileTools() {
  return (
    <div className="px-1 sm:px-0 pt-6 md:pt-0 border-t md:border-t-0 border-neutral-200/80 text-left space-y-6">
      {/* แบ่งเป็น 2 คอลัมน์บนแท็บเล็ต/มือถือแนวนอน และเรียงแนวตั้งบนจอคอม (md:grid-cols-1) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-1 gap-5 sm:gap-6">
        {TOOL_GROUPS.map((group) => (
          <div key={group.title}>
            <h4 className="font-mono text-[10px] sm:text-[11px] uppercase tracking-wider text-neutral-400 mb-2.5">
              {group.title}
            </h4>
            <div className="flex flex-wrap gap-2">
              {group.items.map((tool) => (
                <div key={tool.name} className="relative group">
                  <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-white border border-neutral-200/90 flex items-center justify-center shadow-2xs transition-all duration-200 group-hover:-translate-y-0.5 group-hover:border-neutral-400">
                    <img
                      src={tool.iconUrl}
                      alt={tool.name}
                      className="w-4 h-4 opacity-80 group-hover:opacity-100 transition-opacity"
                      loading="lazy"
                    />
                  </div>

                  {/* Floating Tooltip */}
                  <div className="pointer-events-none absolute bottom-full left-1/2 -translate-x-1/2 mb-2 w-max max-w-[165px] sm:max-w-[185px] px-2.5 py-1.5 rounded-lg bg-neutral-900 text-white text-[10px] sm:text-[11px] leading-tight shadow-md opacity-0 translate-y-1 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-150 z-30">
                    <p className="font-medium">{tool.name}</p>
                    <p className="text-[9px] sm:text-[10px] text-neutral-300 mt-0.5">
                      {tool.desc}
                    </p>
                    <span className="absolute top-full left-1/2 -translate-x-1/2 border-4 border-transparent border-t-neutral-900" />
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Focus Tags */}
      <div className="pt-1">
        <h4 className="font-mono text-[10px] sm:text-[11px] uppercase tracking-wider text-neutral-400 mb-2.5">
          Focus
        </h4>
        <div className="flex flex-wrap gap-1.5">
          {SKILL_TAGS.map((skill) => (
            <span
              key={skill}
              className="px-2.5 py-1 rounded-full bg-neutral-100/80 border border-neutral-200/80 font-mono text-[10px] sm:text-[11px] text-neutral-600"
            >
              {skill}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}