import logo from "../assets/logo.png";

const Navbar = () => {
  return (
    <header className="relative z-50 bg-[#1A1919]">
      <div className="max-w-[1440px] mx-auto px-[27px] h-[90px] flex items-center justify-between">
        <img src={logo} alt="BotLeague" className="h-[58px] w-[290px] object-contain object-left" />

        <nav className="hidden lg:flex items-center gap-[40px]">
          {["Events", "Programs", "Community", "Ranks"].map((item) => (
            <a
              key={item}
              href="#"
              className="font-orbitron text-[22px] font-normal text-white hover:text-[#FF4C4C] transition-colors"
            >
              {item}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-[25px]">
          <button className="h-[43px] w-[121px] border border-white rounded-[8px] btn-shadow font-roboto text-[18px] font-semibold uppercase hover:bg-white/5 transition-colors">
            Login
          </button>
          <button className="h-[43px] w-[163px] bg-[#FF4C4C] rounded-[8px] btn-shadow font-roboto text-[18px] font-semibold uppercase hover:bg-[#e04444] transition-colors">
            Register Now
          </button>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
