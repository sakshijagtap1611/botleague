import roboRace from "../assets/robo-race.png";
import lineFollower from "../assets/line-follower-74ce1b.png";
import rcRacing from "../assets/rc-racing.png";
import fpvDrone from "../assets/fpv-drone.png";
import roboHockey from "../assets/robo-hockey.png";
import roboWar from "../assets/robo-war.png";
import robotDecoration from "../assets/robot-decoration.png";

const topRow = [
  { image: roboRace, title: "Robo Race" },
  { image: lineFollower, title: "Line Follower" },
  { image: rcRacing, title: "RC Racing" },
  { image: fpvDrone, title: "FPV Drone Racing & Aeromodelling", small: true },
];

const bottomRow = [
  { image: roboHockey, title: "Robo Hockey" },
  { image: roboWar, title: "Robo War" },
];

const DisciplineCard = ({
  image,
  title,
  small,
}: {
  image: string;
  title: string;
  small?: boolean;
}) => (
  <div className="h-[317px] bg-[rgba(255,255,255,0.08)] border border-[rgba(255,255,255,0.4)] rounded-[15px] overflow-hidden">
    <img src={image} alt={title} className="w-full h-[236px] object-cover" />
    <p
      className={`font-roboto font-medium tracking-[0.04em] text-white px-4 pt-3 ${
        small ? "text-[25px] leading-tight" : "text-[35px]"
      }`}
    >
      {title}
    </p>
  </div>
);

const Disciplines = () => {
  return (
    <section className="bg-black rounded-[10px] py-[91px] mx-auto max-w-[1440px] relative overflow-hidden">
      <div className="px-[68px]">
        <p className="font-orbitron text-[30px] font-semibold tracking-[0.04em] text-[#FF4C4C] pl-[21px]">
          SPORTS
        </p>
        <h2 className="font-orbitron text-[50px] font-bold tracking-[0.04em] uppercase mt-[7px] pl-[21px] mb-[50px]">
          COMPETITION DISCIPLINES
        </h2>

        <div className="grid grid-cols-4 gap-[35px] mb-[35px]">
          {topRow.map((d) => (
            <DisciplineCard key={d.title} {...d} />
          ))}
        </div>

        <div className="grid grid-cols-4 gap-[35px] relative">
          {bottomRow.map((d) => (
            <DisciplineCard key={d.title} {...d} />
          ))}
          <div className="col-span-2 relative">
            <img
              src={robotDecoration}
              alt=""
              className="absolute bottom-[-40px] left-[50px] w-[711px] h-[362px] object-contain opacity-80 pointer-events-none"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Disciplines;
