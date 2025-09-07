import { Button } from "@/components/ui/button";
import {
  FaReact, FaAws, FaDocker, FaNodeJs, FaGithub,
  FaTwitter, FaLinkedin, FaInstagram, FaGoogle, FaApple
} from "react-icons/fa";
import {
  SiNextdotjs, SiVercel, SiRedux, SiTypescript, SiFacebook
} from "react-icons/si";

const fallbackUrls = [
  "https://upload.wikimedia.org/wikipedia/commons/a/a7/React-icon.svg",
  "https://upload.wikimedia.org/wikipedia/commons/9/96/Among_Us_icon.png"
];

const iconConfigs = [
  { Icon: FaReact, color: "#61DAFB" },
  { Icon: FaAws, color: "#FF9900" },
  { Icon: FaDocker, color: "#2496ED" },
  { Icon: FaNodeJs, color: "#339933" },
  { Icon: SiNextdotjs, color: "#000000" },
  { Icon: SiVercel, color: "#000000" },
  { Icon: SiRedux, color: "#764ABC" },
  { Icon: SiTypescript, color: "#3178C6" },
  { Icon: FaGithub, color: "#181717" },
  { Icon: FaTwitter, color: "#1DA1F2" },
  { Icon: FaLinkedin, color: "#0077B5" },
  { Icon: FaInstagram, color: "#E1306C" },
  { Icon: FaGoogle, color: "#DB4437" },
  { Icon: FaApple, color: "#000000" },
  { Icon: SiFacebook, color: "#1877F2" },
  { Icon: null, img: fallbackUrls[0] },
  { Icon: null, img: fallbackUrls[1] },
];

interface StackFeatureSectionProps {
  title?: string;
  description?: string;
  showButtons?: boolean;
}

export default function StackFeatureSection({ 
  title, 
  description, 
  showButtons = false 
}: StackFeatureSectionProps) {
  const orbitCount = 3;
  const orbitGap = 8; // rem between orbits
  const iconsPerOrbit = Math.ceil(iconConfigs.length / orbitCount);

  return (
    <section className="relative max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between h-auto md:h-[30rem] overflow-hidden px-4 md:px-0">
      {/* Left side: Heading and Text */}
      <div className="w-full md:w-1/2 z-10 md:pr-8 mb-8 md:mb-0 text-center md:text-left">
        {title && (
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6 gradient-text">
            {title}
          </h2>
        )}
        {description && (
          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mb-6 mx-auto md:mx-0">
            {description}
          </p>
        )}
        {showButtons && (
          <div className="flex items-center gap-3 justify-center md:justify-start">
            <Button variant="default">
              Get Started
            </Button>
            <Button variant="outline">Learn More</Button>
          </div>
        )}
      </div>

      {/* Right side: Half circle orbit animation */}
      <div className="relative w-full md:w-1/2 h-[18rem] md:h-full flex items-center justify-center md:justify-end overflow-hidden">
        <div className="relative w-[20rem] sm:w-[25rem] md:w-[50rem] h-[20rem] sm:h-[25rem] md:h-[50rem] md:translate-x-[25%] flex items-center justify-center">
          {/* Center Circle */}
          <div className="w-32 h-32 rounded-full bg-gradient-to-br from-primary/20 to-secondary/20 backdrop-blur-sm border-2 border-primary/30 shadow-2xl glow-primary flex items-center justify-center">
            <FaReact className="w-16 h-16 text-primary animate-pulse" />
          </div>

          {/* Generate Orbits */}
          {[...Array(orbitCount)].map((_, orbitIdx) => {
            const size = `${12 + orbitGap * (orbitIdx + 1)}rem`; // equal spacing
            const angleStep = (2 * Math.PI) / iconsPerOrbit;

            return (
              <div
                key={orbitIdx}
                className="absolute rounded-full border-2 border-dotted border-primary/40 opacity-60"
                style={{
                  width: size,
                  height: size,
                  animation: `spin-orbit ${12 + orbitIdx * 6}s linear infinite`,
                }}
              >
                {iconConfigs
                  .slice(orbitIdx * iconsPerOrbit, orbitIdx * iconsPerOrbit + iconsPerOrbit)
                  .map((cfg, iconIdx) => {
                    const angle = iconIdx * angleStep;
                    const x = 50 + 50 * Math.cos(angle);
                    const y = 50 + 50 * Math.sin(angle);

                    return (
                      <div
                        key={iconIdx}
                        className="absolute bg-gradient-to-br from-card to-card/80 backdrop-blur-md border-2 border-primary/20 rounded-full p-3 shadow-xl transition-all duration-300 hover:scale-125 hover:border-primary/60 hover:shadow-2xl hover:shadow-primary/30 group"
                        style={{
                          left: `${x}%`,
                          top: `${y}%`,
                          transform: "translate(-50%, -50%)",
                        }}
                      >
                        {cfg.Icon ? (
                          <cfg.Icon 
                            className="w-8 h-8 group-hover:scale-110 transition-transform duration-300" 
                            style={{ color: cfg.color, filter: 'brightness(1.2) saturate(1.3)' }} 
                          />
                        ) : (
                          <img
                            src={cfg.img}
                            alt="tech icon"
                            className="w-8 h-8 object-contain group-hover:scale-110 transition-transform duration-300"
                            style={{ filter: 'brightness(1.2) saturate(1.3)' }}
                          />
                        )}
                      </div>
                    );
                  })}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}