import darkLogo from "@/assets/logos/logo-dark.png";
import logo from "@/assets/logos/logo.png";
import Image from "next/image";

export function Logo({ collapsed }: { collapsed?: boolean }) {
  return (
    <div className="flex items-center justify-center">
      <Image
        src={logo}
        alt="TalentScope logo"
        width={collapsed ? 40 : 140}
        height={40}
        className="dark:hidden object-contain"
        priority
      />

      <Image
        src={darkLogo}
        alt="TalentScope logo dark"
        width={collapsed ? 40 : 140}
        height={40}
        className="hidden dark:block object-contain"
        priority
      />
    </div>
  );
}