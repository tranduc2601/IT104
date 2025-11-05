const Positions = () => {
  return (
    <div className="space-y-8 w-[400px] mx-auto">
      {/* Hình 1.1: Các phần tử nằm bên trái */}
      <div className="flex justify-start gap-2">
        <Button label="01" />
        <Button label="02" />
        <Button label="03" />
      </div>

      {/* Hình 1.2: Các phần tử nằm bên phải */}
      <div className="flex justify-end gap-2">
        <Button label="01" />
        <Button label="02" />
        <Button label="03" />
      </div>

      {/* Hình 1.3: Các phần tử nằm ở giữa */}
      <div className="flex justify-center gap-2">
        <Button label="01" />
        <Button label="02" />
        <Button label="03" />
      </div>

      {/* Hình 1.4: Các phần tử giãn ra hai bên */}
      <div className="flex justify-between gap-2">
        <Button label="01" />
        <Button label="02" />
        <Button label="03" />
      </div>

      {/* Hình 1.5: Các phần tử giãn đều 2 bên */}
      <div className="flex justify-around gap-2">
        <Button label="01" />
        <Button label="02" />
        <Button label="03" />
      </div>

      {/* Hình 1.6: Các phần tử giữa đều */}
      <div className="flex justify-evenly gap-2">
        <Button label="01" />
        <Button label="02" />
        <Button label="03" />
      </div>
    </div>
  );
};

const Button = ({ label }: { label: string }) => (
  <button className="px-4 py-2 bg-blue-500 text-white rounded shadow">
    {label}
  </button>
);

export default Positions;
