import toolsIcon from "../assets/icons/tools.svg";
import palaceIcon from "../assets/icons/palace.svg";
import rankingIcon from "../assets/icons/ranking.svg";
import communityIcon from "../assets/icons/community.svg";

const steps = [
  { icon: toolsIcon, label: "BUILD YOUR\nTEAM", step: "STEP 1" },
  { icon: palaceIcon, label: "COMPETE ACROSS\nINDIA", step: "STEP 2" },
  { icon: rankingIcon, label: "EARN NATIONAL\nRANKING & VALUE", step: "STEP 3" },
  { icon: communityIcon, label: "JOIN THE \nLEAGUE", step: "STEP 4" },
];

const UserJourney = () => {
  return (
    <section className="bg-black rounded-[10px] py-[67px] mx-auto max-w-[1440px]">
      <div className="text-center">
        <p className="font-roboto text-[30px] font-medium tracking-[0.02em] text-[#FF4C4C]">USER JOURNEY</p>
        <h2 className="font-orbitron text-[45px] font-bold tracking-[0.02em] mt-[5px]">
          YOUR PATH TO THE LEAGUE
        </h2>
        <p className="font-roboto text-[25px] font-medium tracking-[0.02em] text-[rgba(217,217,217,0.4)] mt-[3px]">
          Lorem Ipsum Lorem Ipsum Lorem Ipsum
        </p>
      </div>

      <div className="flex items-start justify-center mt-[85px] px-[80px]">
        {steps.map((step, i) => (
          <div key={step.step} className="flex items-start">
            <div className="flex flex-col items-center w-[180px]">
              <div className="relative w-[180px] h-[186px] flex items-center justify-center">
                <div className="absolute inset-0 rounded-full bg-[#2D2D2D]" />
                <div className="relative w-[140px] h-[140px] rounded-full bg-[rgba(0,0,0,0.69)] border-[5px] border-[#1101D4] flex items-center justify-center">
                  <img src={step.icon} alt="" className="w-[67px] h-[67px] object-contain" />
                </div>
              </div>
              <div className="w-[2px] h-[35px] bg-[rgba(255,255,255,0.75)]" />
              <p className="font-roboto text-[25px] font-medium tracking-[0.02em] text-[rgba(255,76,76,0.93)]">
                {step.step}
              </p>
              <p className="font-roboto text-[26px] font-medium tracking-[0.02em] text-center whitespace-pre-line mt-[23px] leading-[1.15]">
                {step.label}
              </p>
            </div>
            {i < steps.length - 1 && (
              <div className="w-[106px] h-[5px] bg-[#1101D4] mt-[93px] flex-shrink-0" />
            )}
          </div>
        ))}
      </div>
    </section>
  );
};

export default UserJourney;
