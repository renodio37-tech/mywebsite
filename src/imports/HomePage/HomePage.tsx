import svgPaths from "./svg-sowkiu5r87";
import imgImage1 from "./9c6c943e12dba8f2033ec2d977d1baef4a96ad57.png";
import imgPolmedBurger1 from "./e1b147aa70cb174766435ecbff6728666779cb9e.png";

function IcBaselinePerson() {
  return (
    <div className="w-[24px] h-[24px]" data-name="ic:baseline-person">
      <div className="w-[16px] h-[16px] mt-[4px] ml-[4px]" data-name="Vector">
        <svg className="block w-full h-full" fill="none" preserveAspectRatio="none" viewBox="0 0 49.5354 49.5354">
          <path d={svgPaths.p2e10b180} fill="white" id="Vector" />
        </svg>
      </div>
    </div>
  );
}

export default function HomePage() {
  return (
    <div className="bg-black relative w-[1920px] h-[950px] overflow-hidden" data-name="Home Page">
      {/* Background Image */}
      <div className="absolute w-[2024px] h-[1349px] left-[-53px] top-[-399px]" data-name="image 1">
        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImage1} />
      </div>

      {/* Gradient Overlay */}
      <div className="absolute bg-gradient-to-b from-[rgba(0,0,0,0)] to-black w-[2933px] h-[1466px] left-[-507px] top-[-516px]" />

      {/* Logo */}
      <div className="absolute h-[172px] left-[99px] top-[83px] w-[167px]" data-name="POLMED BURGER 1">
        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgPolmedBurger1} />
      </div>

      {/* Navigation - HOME */}
      <p className="[word-break:break-word] absolute font-['Inter'] font-bold left-[1210px] top-[86px] leading-[normal] not-italic text-[24px] text-white tracking-[-0.3px]">HOME</p>

      {/* Navigation - REKOMENDASI */}
      <p className="[word-break:break-word] absolute font-['Inter'] font-bold left-[1331px] top-[86px] leading-[normal] not-italic text-[24px] text-white tracking-[-0.3px]">REKOMENDASI</p>

      {/* User Profile */}
      <p className="[word-break:break-word] absolute font-['Inter'] font-bold left-[1583px] top-[62px] leading-[normal] not-italic text-[20px] text-white tracking-[-0.3px]">SamanBrembo29</p>
      <div className="absolute left-[1778px] top-[53px]">
        <IcBaselinePerson />
      </div>

      {/* Welcome Text */}
      <div className="[word-break:break-word] absolute font-['Inter'] font-bold left-[688px] top-[377px] leading-[64px] not-italic text-[64px] text-center text-white tracking-[-0.3px] whitespace-nowrap">
        <p className="m-0">WELCOME TO</p>
        <p className="m-0">POLMED BURGER</p>
      </div>

      {/* Search Box */}
      <div className="absolute left-[685px] top-[560px] w-[550px] h-[65px] flex items-center bg-white rounded-full px-[7px]">
        <input
          className="flex-1 h-full bg-transparent outline-none border-none font-['Inter'] not-italic text-[20px] text-gray-400 px-[20px] placeholder:text-gray-400"
          placeholder="Search"
          type="text"
        />
        <div className="bg-[red] rounded-[19.5px] w-[105px] h-[51px] flex items-center justify-center cursor-pointer flex-shrink-0">
          <p className="[word-break:break-word] font-['Inter'] font-bold leading-[normal] not-italic text-[32px] text-white tracking-[-0.3px] m-0">GO</p>
        </div>
      </div>

      {/* Bottom Red Bar */}
      <div className="absolute bg-[red] h-[229px] left-[-38px] opacity-80 rounded-[19.5px] top-[820px] w-[2046px]" />
    </div>
  );
}
