
import { useState } from "react";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { AlignJustify, X } from "lucide-react";

import Nav from "./Nav";
import Logo from "./Logo";
import Socials from "./Socials";

const MobileNav = () => {
  const [isOpen, setIsOpen] = useState(false);

  const handleNavClick = () => {
    setIsOpen(false);
  };

  return (
    <Sheet open={isOpen} onOpenChange={setIsOpen}>
      <SheetTrigger asChild>
        <AlignJustify
          className="cursor-pointer text-slate-900 hover:text-yellow-300 transition-colors duration-300"
          onClick={() => setIsOpen(!isOpen)}
        />
      </SheetTrigger>

      <SheetContent
        className="bg-[#fffb00]/95 backdrop-blur-lg text-gray-900 shadow-2xl rounded-xl max-w-sm mx-auto mt-24 p-8 animate-in fade-in zoom-in duration-300"
        side={undefined} // agar tidak slide dari kanan
      >
        <div className="flex flex-col items-center gap-y-10">
          {/* Tombol close */}
          {/* <X
            className="self-end cursor-pointer hover:text-yellow-300 transition-colors"
            onClick={() => setIsOpen(false)}
          /> */}

          <Logo />

          <Nav
            containerStyles="flex flex-col items-center gap-y-6"
            linkStyles="text-lg font-semibold hover:text-yellow-300 transition-all duration-300"
            onNavClick={handleNavClick}
          />

          <Socials
            containerStyles="flex gap-x-6"
            iconsStyles="text-xl text-white hover:text-yellow-300 hover:scale-110 transition-transform"
          />
        </div>
      </SheetContent>
    </Sheet>
  );
};

export default MobileNav;
