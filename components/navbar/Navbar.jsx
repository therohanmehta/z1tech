import Image from "next/image";

export default function Navbar() {
  return (
    <div className=" h-auto lg:h-[80px] border-b opacity-100  top-0 left-0 z-40  grid grid-cols-2 px-10 ">
      <div className="h-full flex items-center">
        <Image src={"/images/logo.svg"} alt="logo" height={200} width={300} className="h-[30px]  lg:h-[30%] w-auto " />
      </div>

      <div className="flex items-center justify-end">
        <p className="lg:w-3/4 w-full text-balance text-sm lg:text-md  text-end text-black">
          We’re building the backbone of Canadian digital media — a next-gen platform that gives creators the tools to thrive.
        </p>
      </div>
    </div>
  );
}
