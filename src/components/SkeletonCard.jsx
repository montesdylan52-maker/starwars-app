const SkeletonCard = () => {
  return (
    <div className="flex flex-col gap-4 bg-gray-800 rounded-lg p-4">
      <div className="skeleton h-32 w-full"></div>
      <div className="skeleton h-4 w-28"></div>
      <div className="skeleton h-4 w-full"></div>
      <div className="skeleton h-4 w-full"></div>
    </div>
  );
};

export default SkeletonCard; 