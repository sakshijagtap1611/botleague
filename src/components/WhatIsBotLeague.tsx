import botIllustration from "../assets/bot-illustration.png";

const features = [
  {
    num: "1.",
    title: "STRUCTURED EVENTS",
    quote: '"From one-off events to a year-round competitive season."',
    top: true,
  },
  {
    num: "2.",
    title: "DIGITAL IDENTITY",
    quote: '"Your professional robotics legacy, tracked and verified."',
    top: true,
  },
  {
    num: "3.",
    title: "NATIONAL RANKING",
    quote: '"Benchmark your skills against the best engineers in India."',
    top: false,
  },
  {
    num: "4.",
    title: "CAREER PATHWAY",
    quote: '"Turning arena victories into real-world industry opportunities."',
    top: false,
  },
];

const WhatIsBotLeague = () => {
  return (
    <section className="py-[93px]">
      <div className="max-w-[1440px] mx-auto px-[62px]">
        <h2 className="font-orbitron text-[50px] font-bold tracking-[0.02em] uppercase mb-[59px] pl-[35px]">
          WHAT IS BOTLEAGUE?
        </h2>

        <div className="flex gap-[200px]">
          <div className="flex-1 grid grid-cols-2 gap-x-[137px] gap-y-[123px]">
            {features.map((f) => (
              <div key={f.title}>
                <p className="font-roboto text-[35px] font-medium tracking-[0.02em] leading-[1.2]">
                  <span className="text-[#FF4C4C] font-semibold text-[40px]">{f.num}</span>
                  <br />
                  <span className="text-[38px]">{f.title}</span>
                </p>
                <p className="font-roboto text-[25px] tracking-[0.02em] text-[rgba(255,255,255,0.55)] mt-[21px] leading-[1.2]">
                  {f.quote}
                </p>
              </div>
            ))}
          </div>

          <div className="flex-shrink-0">
            <img
              src={botIllustration}
              alt="BotLeague Robot"
              className="w-[375px] h-[386px] object-contain"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhatIsBotLeague;
