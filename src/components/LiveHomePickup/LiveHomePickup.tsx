
const LiveHomePickup = () => {
  return (
    <div className="flex items-center space-x-2 bg-red text-red px-5  py-2  rounded-full w-fit cursor-pointer">
      <span className="relative flex h-3 w-3 ">
        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-500 opacity-75"></span>
        <span className="relative inline-flex rounded-full h-3 w-3 bg-red-500"></span>
      </span>
      <span className="text-lg pl-2 font-500  ">Live Home Pickup</span>
    </div>
  );
};

export default LiveHomePickup;
