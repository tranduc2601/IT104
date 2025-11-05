type Callback = (result: number) => void;

const calculate = (a: number, b: number, callback: Callback): void => {
  const sum = a + b;
  callback(sum);
};

calculate(5, 7, (result) => {
  console.log(`Tổng của hai số là: ${result}`);
});
