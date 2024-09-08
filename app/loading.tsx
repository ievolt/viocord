import Image from "next/image";

const Loading = () => {
  return (
    <div className="h-full w-full flex flex-col justify-center items-center">
      <Image
        src="/logo/2.png"
        alt="Viocord"
        width={200}
        height={200}
        className="animate-pulse"
      />
    </div>
  );
};

export default Loading;
