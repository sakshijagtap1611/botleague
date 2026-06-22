import iconNational from "../assets/icons/icon-national.svg";
import iconFair from "../assets/icons/icon-fair.svg";
import iconCareer from "../assets/icons/icon-career.svg";
import iconEco from "../assets/icons/icon-eco.svg";
import advantageRobot from "../assets/advantage-robot.png";

const advantages = [
  { icon: iconNational, title: "NATIONAL RECOGNITION", desc: null },
  { icon: iconFair, title: "FAIR JUDGING", desc: null },
  {
    icon: iconCareer,
    title: "CAREER OPS",
    desc: '"Bridge the gap between arena victories and top-tier tech placements."',
  },
  {
    icon: iconEco,
    title: "HIGH - ENERGY ECO",
    desc: '"Join a nationwide community of elite innovators and robotics athletes."',
  },
];

const LeagueAdvantage = () => {
  return (
    <section className="py-[80px] relative overflow-hidden">
      <div className="max-w-[1440px] mx-auto px-[97px]">
        <p className="font-orbitron text-[45px] font-semibold tracking-[0.04em] text-[#FF4C4C]">
          WHY REGISTER ?
        </p>
        <h2 className="font-orbitron text-[50px] font-bold tracking-[0.04em] uppercase mt-[7px] mb-[73px]">
          THE LEAGUE ADVANTAGE
        </h2>

        <div className="flex">
          <div className="w-[550px] space-y-[123px] pt-[36px] flex-shrink-0">
            {advantages.map((item) => (
              <div key={item.title} className="flex items-start gap-[30px]">
                <img src={item.icon} alt="" className="w-[88px] h-[71px] object-contain flex-shrink-0" />
                <div>
                  <h3 className="font-roboto text-[40px] font-medium leading-tight">{item.title}</h3>
                  {item.desc && (
                    <p className="font-roboto text-[25px] text-[rgba(255,255,255,0.55)] mt-[6px] leading-[1.2]">
                      {item.desc}
                    </p>
                  )}
                </div>
              </div>
            ))}
          </div>

          <div className="flex-1 flex justify-end">
            <img
              src={advantageRobot}
              alt="Robot"
              className="w-[831px] max-w-none h-auto object-contain -mt-[20px]"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default LeagueAdvantage;
