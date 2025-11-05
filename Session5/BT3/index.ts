export {};
class Employee {
  public name: string;
  protected company: string;
  private phone: string;

  constructor(name: string, company: string, phone: string) {
    this.name = name;
    this.company = company;
    this.phone = phone;
  }
  getPhone = (): string => {
    return this.phone;
  };
  setPhone(newPhone: string): void {
    this.phone = newPhone;
  }
    printInfo(): void {
    console.log(`Ten: ${this.name}`);
    console.log(`Cong ty: ${this.company}`);
    console.log(`SDT: ${this.phone}`);
  }
}

const emp = new Employee("Nguyen Van A", "Rikkei", "0123456789");
console.log("Truy cap public: ", emp.name);

console.log("SDT qua getter:", emp.getPhone());
emp.printInfo();
