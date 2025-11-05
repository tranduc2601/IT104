"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
// ✅ Generic Class DataStore dùng arrow function trong method
class DataStore {
    constructor() {
        this.data = [];
        // Thêm item vào danh sách
        this.add = (item) => {
            this.data.push(item);
        };
        // Trả về toàn bộ danh sách
        this.getAll = () => {
            return [...this.data]; // sao chép mảng tránh thay đổi trực tiếp
        };
        // Xóa phần tử tại vị trí index
        this.remove = (index) => {
            if (index >= 0 && index < this.data.length) {
                this.data.splice(index, 1);
            }
        };
    }
}
//# sourceMappingURL=index.js.map