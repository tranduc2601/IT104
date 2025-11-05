const CardGrid = () => {
  return (
    <div className="grid grid-cols-3 gap-4 w-[600px] mx-auto">
      {Array.from({ length: 9 }, (_, i) => (
        <div
          key={i}
          className="bg-[#d946ef] text-white font-semibold rounded-md py-4 text-center"
        >
          0{i + 1}
        </div>
      ))}
    </div>
  );
};

export default CardGrid;
