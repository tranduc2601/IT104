export{};
// ✅ Generic Class DataStore dùng arrow function trong method
class DataStore<T> {
  private data: T[] = [];

  // Thêm item vào danh sách
  add = (item: T): void => {
    this.data.push(item);
  };

  // Trả về toàn bộ danh sách
  getAll = (): T[] => {
    return [...this.data]; // sao chép mảng tránh thay đổi trực tiếp
  };

  // Xóa phần tử tại vị trí index
  remove = (index: number): void => {
    if (index >= 0 && index < this.data.length) {
      this.data.splice(index, 1);
    }
  };
}
