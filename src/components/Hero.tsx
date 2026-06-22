import heroBg from "../assets/hero-bg.png";

const Hero = () => {
  return (
    <section className="relative bg-black">
      <div className="max-w-[1440px] mx-auto relative h-[621px] overflow-hidden">
        {/* Red accent line */}
        <div className="absolute top-0 left-[363px] w-[110px] h-[5px] bg-[#FF4C4C] z-20" />

        {/* Background image */}
        <img
          src={heroBg}
          alt=""
          className="absolute top-0 left-[363px] w-[1077px] h-[621px] object-cover"
        />

        {/* Gradient overlay */}
        <div className="absolute top-0 left-0 w-[816px] h-[621px] hero-gradient z-10" />

        {/* Live badge */}
        <div className="absolute top-[33px] right-[172px] z-20 flex items-center h-[39px] px-4 bg-[#1A1919] border border-[rgba(217,217,217,0.4)] rounded-[5px] gap-2">
          <span className="w-2 h-2 rounded-full bg-[#FF4C4C]" />
          <span className="font-roboto text-[16px] font-normal">
            <span className="text-[#FF4C4C] font-semibold">LIVE</span>
            <span className="text-[#FF4C4C]"> : </span>
            <span className="text-white">Episode 14 · Bengaluru Regionals</span>
            <span className="text-[#FF4C4C] ml-4 font-semibold">WATCH LIVE</span>
          </span>
        </div>

        {/* Content */}
        <div className="relative z-20 px-[81px] pt-[153px]">
          <h1 className="font-orbitron text-[72px] font-semibold leading-[1.1] tracking-[0.02em] uppercase max-w-[781px]">
            INDIA&apos;S ULTIMATE
            <br />
            ROBOTICS ARENA
          </h1>

          <p className="mt-[13px] font-roboto text-[28px] font-medium text-[#D9D9D9] max-w-[427px] leading-[1.2]">
            Build.Compete.Rank.The National
            <br />
            Ecosystem for Robotics Arena
          </p>

          <div className="flex gap-[13px] mt-[33px]">
            <button className="btn-gradient h-[52px] w-[236px] rounded-[5px] font-roboto text-[21px] font-medium uppercase hover:opacity-90 transition-opacity">
              Create Account
            </button>
            <button className="h-[52px] w-[236px] rounded-[5px] border border-white btn-shadow font-roboto text-[21px] font-medium uppercase hover:bg-white/5 transition-colors">
              Explore Events
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
