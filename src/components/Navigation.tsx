import { Home, User, Code, Mail } from 'lucide-react';
import { NavBar } from "@/components/ui/tubelight-navbar";

const Navigation = () => {
  const navItems = [
    { name: 'Home', url: '#', icon: Home },
    { name: 'Skills', url: '#skills', icon: User },
    { name: 'Projects', url: '#projects', icon: Code },
    { name: 'Contact', url: '#contact', icon: Mail },
  ];

  const scrollToSection = (href: string) => {
    if (href === '#') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      const element = document.querySelector(href);
      element?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return <NavBar items={navItems} onItemClick={scrollToSection} />;
};

export default Navigation;