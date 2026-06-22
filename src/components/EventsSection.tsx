const BracketLines = () => (
  <svg className="absolute inset-0 w-full h-full pointer-events-none" viewBox="0 0 480 480" fill="none">
    <line x1="152" y1="149" x2="174" y2="149" stroke="#FF4C4C" strokeWidth="2" />
    <line x1="174" y1="66" x2="174" y2="150" stroke="#FF4C4C" strokeWidth="2" />
    <line x1="174" y1="110" x2="214" y2="110" stroke="#FF4C4C" strokeWidth="2" />
    <line x1="152" y1="235" x2="175" y2="235" stroke="#FF4C4C" strokeWidth="2" />
    <line x1="175" y1="235" x2="175" y2="319" stroke="#FF4C4C" strokeWidth="2" />
    <line x1="175" y1="279" x2="215" y2="279" stroke="#FF4C4C" strokeWidth="2" />
    <line x1="152" y1="318" x2="174" y2="318" stroke="#FF4C4C" strokeWidth="2" />
    <line x1="214" y1="90" x2="332" y2="90" stroke="#FF4C4C" strokeWidth="2" />
    <line x1="214" y1="259" x2="332" y2="259" stroke="#FF4C4C" strokeWidth="2" />
    <line x1="332" y1="90" x2="332" y2="259" stroke="#FF4C4C" strokeWidth="2" />
    <line x1="332" y1="290" x2="368" y2="290" stroke="#FF4C4C" strokeWidth="2" />
  </svg>
);

const LiveNowCard = () => {
  return (
    <div className="bg-[#1E1E1E] border border-[rgba(217,217,217,0.36)] rounded-[10px] p-6 h-[480px] relative overflow-hidden">
      
      {/* Header */}
      <div className="flex justify-between items-start">
        <div>
          <h3 className="text-[30px] font-medium tracking-[0.02em]">
            Bengaluru Regionals
          </h3>

          <p className="text-[25px] text-white/40 mt-1">
            Lorem Ipsum
          </p>
        </div>

        <span className="bg-[#FF4C4C] text-[12px] px-3 py-1 rounded">
          Ongoing
        </span>
      </div>

      <hr className="border-white/20 my-5" />

      {/* Tournament Layout */}
      <div className="relative h-[260px] mt-8">

  {/* Left Round */}
  <div className="absolute left-0 top-0 flex flex-col gap-8">
    <div className="w-[80px] h-[28px] bg-white/30 rounded"></div>
    <div className="w-[80px] h-[28px] bg-white/30 rounded"></div>
    <div className="w-[80px] h-[28px] bg-white/30 rounded"></div>
    <div className="w-[80px] h-[28px] bg-white/30 rounded"></div>
  </div>

  {/* Semi Finals */}
  <div className="absolute left-[130px] top-[25px] flex flex-col gap-[95px]">
    <div className="w-[80px] h-[28px] bg-white/30 rounded"></div>
    <div className="w-[80px] h-[28px] bg-white/30 rounded"></div>
  </div>

  {/* Winner */}
  <div className="absolute left-[260px] top-[105px]">
    <div className="w-[80px] h-[28px] bg-white/30 rounded"></div>
  </div>

  <svg
    className="absolute inset-0 w-full h-full"
    viewBox="0 0 350 260"
    fill="none"
  >
    {/* Top pair */}
    <path
      d="M80 15 H110 V50 H130"
      stroke="#FF4C4C"
      strokeWidth="2"
    />
    <path
      d="M80 70 H110 V50 H130"
      stroke="#FF4C4C"
      strokeWidth="2"
    />

    {/* Bottom pair */}
    <path
      d="M80 145 H110 V180 H130"
      stroke="#FF4C4C"
      strokeWidth="2"
    />
    <path
      d="M80 200 H110 V180 H130"
      stroke="#FF4C4C"
      strokeWidth="2"
    />

    {/* Semi to Winner */}
    <path
      d="M210 40 H240 V120 H260"
      stroke="#FF4C4C"
      strokeWidth="2"
    />

    <path
      d="M210 170 H240 V120 H260"
      stroke="#FF4C4C"
      strokeWidth="2"
    />
  </svg>
</div>
    </div>
  );
};

const UpcomingCard = ({ title }: { title: string }) => (
  <div className="w-full h-[230px] bg-[#1E1E1E] border border-[rgba(217,217,217,0.36)] rounded-[10px] p-[24px]">
    <h3 className="font-roboto text-[30px] font-medium tracking-[0.02em]">{title}</h3>
    <div className="flex gap-[26px] mt-[14px]">
      {[
        { label: "Date", value: "11/11/25" },
        { label: "Location", value: "BKC" },
        { label: "Category", value: "Lorem" },
      ].map(({ label, value }) => (
        <div key={label}>
          <p className="font-roboto text-[20px] font-medium text-[rgba(255,255,255,0.96)] tracking-[0.02em]">{label}</p>
          <p className="font-roboto text-[20px] font-medium text-[rgba(255,255,255,0.96)] tracking-[0.02em]">{value}</p>
        </div>
      ))}
    </div>
    <button className="mt-[44px] w-[316px] h-[47px] bg-[#FF4C4C] rounded-[5px] btn-shadow font-roboto text-[28px] font-medium tracking-[0.02em] hover:opacity-90 transition-opacity">
      REGISTER
    </button>
  </div>
);

const PastResultsCard = () => (
  <div className="w-full h-[480px] bg-[#1E1E1E] border border-[rgba(217,217,217,0.36)] rounded-[10px] p-[28px]">
    {[
      { title: "Bengaluru Regionals", desc: "Lorem Ipsum" },
      { title: "Bengaluru Regionals", desc: "Lorem Ipsum" },
      { title: "Bengaluru Regionals", desc: "Lorem Ipsum" },
    ].map((item, i) => (
      <div key={i} className={i > 0 ? "mt-[18px] pt-[18px] border-t border-white" : ""}>
        <h3 className="font-roboto text-[30px] font-medium tracking-[0.02em]">{item.title}</h3>
        <p className="font-roboto text-[25px] text-[rgba(255,255,255,0.4)] tracking-[0.02em] mt-[8px]">{item.desc}</p>
      </div>
    ))}
  </div>
);

const EventsSection = () => {
  return (
    <section className="relative py-[80px]">
      <div className="absolute top-[200px] right-[-100px] w-[733px] h-[675px] glow-ellipse rounded-full pointer-events-none" />
      <div className="absolute bottom-[-200px] left-[-401px] w-[733px] h-[675px] glow-ellipse rounded-full pointer-events-none" />

      <div className="max-w-[1440px] mx-auto px-[50px]">
        <h2 className="font-orbitron text-[50px] font-bold tracking-[0.02em] uppercase mb-[40px] pl-[30px]">
          COMPETITIONS &amp; EVENTS
        </h2>

        <div className="grid grid-cols-[480px_412px_409px] gap-[20px]">
          <div>
            <p className="font-orbitron text-[30px] font-medium tracking-[0.02em] text-[#FF4C4C] mb-[27px] pl-[30px]">LIVE NOW</p>
            <LiveNowCard />
          </div>
          <div>
            <p className="font-orbitron text-[30px] font-medium tracking-[0.02em] text-white mb-[27px] pl-[24px]">UPCOMING</p>
            <div className="flex flex-col gap-[20px]">
              <UpcomingCard title="Event in Mumbai" />
              <UpcomingCard title="Event in Delhi" />
            </div>
          </div>
          <div>
            <p className="font-orbitron text-[30px] font-medium tracking-[0.02em] text-white mb-[27px] pl-[19px]">PAST RESULTS</p>
            <PastResultsCard />
          </div>
        </div>
      </div>
    </section>
  );
};

export default EventsSection;
