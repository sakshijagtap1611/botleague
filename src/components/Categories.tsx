import makerbotIcon from "../assets/icons/makerbot.svg";
import ideaIcon from "../assets/icons/idea.svg";
import engineeringIcon from "../assets/icons/engineering.svg";
import bitcoinMindIcon from "../assets/icons/bitcoin-mind.svg";

const categories = [
  {
    icon: makerbotIcon,
    title: "MINI MAKERS",
    desc: "Where Creativity Meets Logic.",
    border: "#FFC702",
  },
  {
    icon: ideaIcon,
    title: "JUNIOR INNOVATORS",
    desc: "Engineering & Strategy Fundamentals.",
    border: "rgba(255, 255, 255, 0.4)",
  },
  {
    icon: engineeringIcon,
    title: "YOUNG ENGINEERS",
    desc: "Advanced Wireless & Autonomous Control.",
    border: "rgba(255, 255, 255, 0.4)",
  },
  {
    icon: bitcoinMindIcon,
    title: "ROBO\nMINDS",
    desc: "Elite Professional Sports & Robotics.",
    border: "rgba(255, 255, 255, 0.4)",
  },
];

const ArrowIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" className="inline-block ml-2">
    <path d="M5 12H19M19 12L13 6M19 12L13 18" stroke="#D9D9D9" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const Categories = () => {
  return (
    <section className="py-[60px]">
      <div className="max-w-[1440px] mx-auto px-[54px]">
        <h2 className="font-orbitron text-[50px] font-bold tracking-[0.04em] uppercase mb-[64px] pl-[43px]">
          CATEGORIES
        </h2>

        <div className="grid grid-cols-4 gap-[30px]">
          {categories.map((cat) => (
            <div
              key={cat.title}
              className="h-[391px] bg-[rgba(255,255,255,0.08)] border rounded-[20px] p-[25px] flex flex-col"
              style={{ borderColor: cat.border }}
            >
              <img src={cat.icon} alt="" className="w-[115px] h-[105px] object-contain mb-[19px]" />
              <h3 className="font-orbitron text-[32px] font-bold tracking-[0.04em] uppercase whitespace-pre-line leading-[1.25]">
                {cat.title}
              </h3>
              <p className="font-roboto text-[20px] font-medium tracking-[0.04em] text-[rgba(255,255,255,0.55)] mt-[7px] flex-1">
                {cat.desc}
              </p>
              <div className="flex items-center mt-auto">
                <span className="font-roboto text-[23px] font-medium tracking-[0.04em] text-[#FF4C4C]" style={{ textShadow: "0px 4px 4px rgba(0,0,0,0.25)" }}>
                  LEARN MORE
                </span>
                <ArrowIcon />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Categories;
