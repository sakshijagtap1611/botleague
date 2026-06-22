import sponsor1 from "../assets/sponsor-1.png";
import sponsor2 from "../assets/sponsor-2.png";
import sponsor3 from "../assets/sponsor-3.png";
import sponsor4 from "../assets/sponsor-4.png";
import sponsor5 from "../assets/sponsor-5.png";
import sponsor6 from "../assets/sponsor-6.png";
import youtubeIcon from "../assets/icons/youtube.svg";

const forms = [
  { title: "BECOME IN JUDGE", fields: ["Name", "Location", "Enroll"] },
  { title: "VOLUNTEER", fields: ["Name", "Location", "Enroll"] },
  { title: "COMMUNITY MEMBER", fields: ["Name", "Location", "Enroll"] },
];

const sponsors = [
  { image: sponsor1, name: "NIT DELHI" },
  { image: sponsor3, name: "INDIAN BIT" },
  { image: sponsor4, name: "NIT SILCHAR" },
  { image: sponsor5, name: "IIT BOMBAY" },
  { image: sponsor2, name: "ROBO COMPANY" },
  { image: sponsor6, name: "ROBO COMPANY" },
];

const JoinEcosystem = () => {
  return (
    <section className="bg-black rounded-[10px] py-[83px] mx-auto max-w-[1440px]">
      <div className="px-[92px]">
        <h2 className="font-orbitron text-[60px] font-bold tracking-[0.04em] uppercase mb-[89px] pl-[5px]">
          JOIN THE ECOSYSTEM
        </h2>

        <div className="grid grid-cols-3 gap-[30px] mb-[117px]">
          {forms.map((form) => (
            <div
              key={form.title}
              className="h-[460px] bg-[rgba(255,255,255,0.06)] border border-[rgba(255,255,255,0.4)] rounded-[15px] p-[25px] flex flex-col"
            >
              <h3 className="font-orbitron text-[27px] font-semibold tracking-[0.04em] uppercase mb-[36px]">
                {form.title}
              </h3>
              <div className="space-y-[21px] flex-1">
                {form.fields.map((field) => (
                  <div
                    key={field}
                    className="h-[60px] bg-[#1E1E1E] border border-[rgba(255,255,255,0.4)] rounded-[10px] flex items-center px-[25px]"
                  >
                    <span className="font-roboto text-[25px] tracking-[0.04em] text-[rgba(255,255,255,0.63)]">
                      {field}
                    </span>
                  </div>
                ))}
              </div>
              <button className="mt-[21px] h-[67px] w-full bg-[#FF4C4C] rounded-[10px] btn-shadow font-roboto text-[35px] font-medium tracking-[0.04em] hover:opacity-90 transition-opacity">
                SIGN UP
              </button>
            </div>
          ))}
        </div>

        <h3 className="font-orbitron text-[35px] font-bold tracking-[0.02em] mb-[48px] pl-[9px]">
          SPONSORS
        </h3>

        <div className="grid grid-cols-3 gap-y-[20px] gap-x-[80px] mb-[80px] opacity-60">
          {sponsors.map((s, i) => (
            <div key={i} className="flex flex-col items-center">
              <img src={s.image} alt={s.name} className="h-[140px] object-contain mb-2" />
              <span className="font-roboto text-[30px] font-semibold tracking-[0.02em]">{s.name}</span>
            </div>
          ))}
        </div>

        <div className="border-t border-[rgba(255,255,255,0.49)] pt-[52px] flex justify-between items-start">
          <div>
            <h4 className="font-roboto text-[30px] font-semibold tracking-[0.02em] mb-4">QUICK LINKS</h4>
          </div>
          <div>
            <h4 className="font-roboto text-[30px] font-semibold tracking-[0.02em] mb-4">SOCIAL MEDIA</h4>
            <div className="flex gap-[42px] items-center">
              <img src={youtubeIcon} alt="YouTube" className="w-[68px] h-[68px]" />
              <svg width="50" height="50" viewBox="0 0 50 50" fill="none">
                <path d="M25 5C14.5 5 6 13.5 6 24C6 34.5 14.5 43 25 43C35.5 43 44 34.5 44 24C44 13.5 35.5 5 25 5Z" fill="rgba(255,255,255,0.55)" />
              </svg>
              <svg width="50" height="50" viewBox="0 0 50 50" fill="none">
                <path d="M25 5C14.5 5 6 13.5 6 24C6 34.5 14.5 43 25 43C35.5 43 44 34.5 44 24C44 13.5 35.5 5 25 5Z" fill="rgba(255,255,255,0.55)" />
              </svg>
              <svg width="47" height="41" viewBox="0 0 47 41" fill="none">
                <path d="M23.5 0L47 41H0L23.5 0Z" stroke="rgba(255,255,255,0.55)" strokeWidth="4" />
              </svg>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default JoinEcosystem;
