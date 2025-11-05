const ElementRelative = () => {
  return (
    <div className="relative w-[300px] h-[200px] bg-sky-200 p-4 rounded-md">
      <p className="text-sky-900">Relative parent</p>
      <div className="absolute bottom-2 left-2 bg-sky-500 text-white px-4 py-2 rounded-md shadow-md">
        Absolute child
      </div>
    </div>
  );
};

export default ElementRelative;
