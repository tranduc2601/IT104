"use strict";
// Quản lý Thư viện – phiên bản ôn tập cho sinh viên
// Đơn giản, rõ ràng, không tối ưu hóa phức tạp :)
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
const readline = __importStar(require("readline"));
// ====== Helper nhập liệu ======
const rl = readline.createInterface({ input: process.stdin, output: process.stdout });
const ask = (q) => new Promise(res => rl.question(q, res));
const askNumber = async (q) => {
    const v = Number((await ask(q)).trim());
    if (Number.isNaN(v)) {
        console.log(">> Vui lòng nhập số hợp lệ!");
        return askNumber(q);
    }
    return v;
};
// ====== Model ======
class Member {
    constructor(name, email, phone) {
        this.name = name;
        this.email = email;
        this.phone = phone;
        this.id = Member._autoId++;
    }
    getDetails() {
        return `Member#${this.id} - ${this.name} | Email: ${this.email} | Phone: ${this.phone}`;
    }
}
Member._autoId = 1;
class Book {
    constructor(title, author, genre) {
        this.title = title;
        this.author = author;
        this.genre = genre;
        this.isAvailable = true;
        this.id = Book._autoId++;
    }
    borrow() { this.isAvailable = false; }
    returnBook() { this.isAvailable = true; }
}
Book._autoId = 1;
class AcademicBook extends Book {
    constructor(title, author) {
        super(title, author, "Học thuật");
    }
    getBookInfo() {
        return `AcademicBook#${this.id} - "${this.title}" by ${this.author} | Sách học thuật chuyên sâu`;
    }
    getSpecialOffers() {
        return ["Giảm 20% cho sinh viên"];
    }
}
class NovelBook extends Book {
    constructor(title, author) {
        super(title, author, "Tiểu thuyết");
    }
    getBookInfo() {
        return `NovelBook#${this.id} - "${this.title}" by ${this.author} | Tiểu thuyết giải trí, tình tiết hấp dẫn`;
    }
    getSpecialOffers() {
        return ["Tặng bookmark"];
    }
}
class ComicBook extends Book {
    constructor(title, author) {
        super(title, author, "Truyện tranh");
    }
    getBookInfo() {
        return `ComicBook#${this.id} - "${this.title}" by ${this.author} | Truyện tranh sinh động, nhiều màu sắc`;
    }
    getSpecialOffers() {
        return ["Mua 2 tặng 1"];
    }
}
class BorrowRecord {
    constructor(member, book) {
        this.member = member;
        this.book = book;
        this.borrowId = BorrowRecord._autoId++;
        this.borrowDate = new Date();
        this.returnDate = null;
    }
    getDetails() {
        const bDate = this.borrowDate.toLocaleString();
        const rDate = this.returnDate ? this.returnDate.toLocaleString() : "Chưa trả";
        return `Record#${this.borrowId} | ${this.member.name} mượn "${this.book.title}" | Mượn: ${bDate} | Trả: ${rDate}`;
    }
}
BorrowRecord._autoId = 1;
// ====== Generic find theo id (áp dụng chung) ======
function findById(collection, id) {
    return collection.find(item => item.id === id);
}
// ====== Library ======
class Library {
    constructor() {
        this.books = [];
        this.members = [];
        this.records = [];
    }
    // bọc generic cho đúng “yêu cầu đề”
    findBookById(collection, id) { return findById(collection, id); }
    findMemberById(collection, id) { return findById(collection, id); }
    findRecordById(collection, id) {
        // BorrowRecord không có "id" mà có "borrowId", nên viết riêng:
        return collection.find(r => r.borrowId === id);
    }
    addBook(book) {
        this.books.push(book);
        console.log(">> Đã thêm sách:", book.getBookInfo());
    }
    addMember(name, email, phone) {
        const m = new Member(name, email, phone);
        this.members.push(m);
        console.log(">> Đã thêm thành viên:", m.getDetails());
        return m;
    }
    borrowBook(memberId, bookId) {
        const member = this.findMemberById(this.members, memberId);
        const book = this.findBookById(this.books, bookId);
        if (!member) {
            console.log(">> Không tìm thấy thành viên.");
            return null;
        }
        if (!book) {
            console.log(">> Không tìm thấy sách.");
            return null;
        }
        if (!book.isAvailable) {
            console.log(">> Sách hiện đang được mượn.");
            return null;
        }
        book.borrow();
        const record = new BorrowRecord(member, book);
        this.records.push(record);
        console.log(">> Mượn sách thành công!", record.getDetails());
        return record;
    }
    returnBook(borrowId) {
        const record = this.findRecordById(this.records, borrowId);
        if (!record) {
            console.log(">> Không tìm thấy phiếu mượn.");
            return;
        }
        if (record.returnDate) {
            console.log(">> Phiếu này đã được trả trước đó.");
            return;
        }
        record.returnDate = new Date();
        record.book.returnBook();
        console.log(">> Trả sách thành công!", record.getDetails());
    }
    listAvailableBooks() {
        // filter
        const list = this.books.filter(b => b.isAvailable);
        if (list.length === 0) {
            console.log(">> Hiện không có sách nào còn sẵn.");
            return;
        }
        console.log("=== Danh sách sách còn sẵn để mượn ===");
        list.forEach(b => console.log(`- ${b.getBookInfo()}`));
    }
    listMemberRecords(memberId) {
        // filter
        const list = this.records.filter(r => r.member.id === memberId);
        if (list.length === 0) {
            console.log(">> Thành viên chưa có lịch sử mượn.");
            return;
        }
        console.log(`=== Lịch sử mượn của Member#${memberId} ===`);
        list.forEach(r => console.log(`- ${r.getDetails()}`));
    }
    calculateBorrowedBooks() {
        // reduce: đếm số sách đang mượn (record chưa trả)
        const total = this.records.reduce((acc, r) => acc + (r.returnDate ? 0 : 1), 0);
        console.log(">> Tổng số sách đang được mượn:", total);
        return total;
    }
    getBookGenreCount() {
        // reduce: gom theo genre → { genre: count }
        const counts = this.books.reduce((acc, b) => {
            var _a;
            acc[b.genre] = ((_a = acc[b.genre]) !== null && _a !== void 0 ? _a : 0) + 1;
            return acc;
        }, { "Học thuật": 0, "Tiểu thuyết": 0, "Truyện tranh": 0 });
        console.log("=== Số lượng sách theo từng thể loại ===");
        // map (trên entries) để “thể hiện” có dùng map
        Object.entries(counts).map(([genre, count]) => {
            console.log(`- ${genre}: ${count}`);
        });
    }
    getBookSpecialOffers(bookId) {
        // find
        const book = this.books.find(b => b.id === bookId);
        if (!book) {
            console.log(">> Không tìm thấy sách.");
            return;
        }
        console.log(`=== Ưu đãi cho sách "${book.title}" ===`);
        book.getSpecialOffers().forEach((offer, i) => console.log(`${i + 1}. ${offer}`));
    }
}
// ====== Demo & Menu ======
const lib = new Library();
// Dữ liệu mẫu để test nhanh (có thể xóa nếu cần)
(function seed() {
    lib.addMember("An", "an@example.com", "0900000001");
    lib.addMember("Bình", "binh@example.com", "0900000002");
    lib.addBook(new AcademicBook("Giải tích 1", "Nguyễn Văn A"));
    lib.addBook(new NovelBook("Dế Mèn Phiêu Lưu Ký", "Tô Hoài"));
    lib.addBook(new ComicBook("Doraemon Tập 1", "Fujiko F. Fujio"));
})();
async function mainMenu() {
    console.log(`
================= LIBRARY MENU =================
1. Thêm thành viên mới
2. Thêm sách mới (Academic / Novel / Comic)
3. Mượn sách
4. Trả sách
5. Hiển thị danh sách sách còn sẵn (filter)
6. Hiển thị lịch sử mượn của 1 thành viên (filter)
7. Tính tổng số sách đang được mượn (reduce)
8. Đếm số lượng sách theo từng thể loại (reduce/map)
9. Tìm kiếm theo id (generic)
10. Hiển thị ưu đãi của 1 sách (find)
11. Thoát
================================================
`);
    const choice = await askNumber("Chọn chức năng (1-11): ");
    switch (choice) {
        case 1: {
            const name = (await ask("Tên: ")).trim();
            const email = (await ask("Email: ")).trim();
            const phone = (await ask("Phone: ")).trim();
            lib.addMember(name, email, phone);
            break;
        }
        case 2: {
            console.log("Chọn loại sách:");
            console.log("1. Academic");
            console.log("2. Novel");
            console.log("3. Comic");
            const type = await askNumber("Loại (1-3): ");
            const title = (await ask("Tiêu đề: ")).trim();
            const author = (await ask("Tác giả: ")).trim();
            if (type === 1)
                lib.addBook(new AcademicBook(title, author));
            else if (type === 2)
                lib.addBook(new NovelBook(title, author));
            else if (type === 3)
                lib.addBook(new ComicBook(title, author));
            else
                console.log(">> Loại không hợp lệ!");
            break;
        }
        case 3: {
            const memberId = await askNumber("Nhập memberId: ");
            const bookId = await askNumber("Nhập bookId: ");
            lib.borrowBook(memberId, bookId);
            break;
        }
        case 4: {
            const borrowId = await askNumber("Nhập borrowId (mã phiếu mượn): ");
            lib.returnBook(borrowId);
            break;
        }
        case 5: {
            lib.listAvailableBooks();
            break;
        }
        case 6: {
            const memberId = await askNumber("Nhập memberId: ");
            lib.listMemberRecords(memberId);
            break;
        }
        case 7: {
            lib.calculateBorrowedBooks();
            break;
        }
        case 8: {
            lib.getBookGenreCount();
            break;
        }
        case 9: {
            console.log("1. Tìm Member   2. Tìm Book   3. Tìm Record");
            const t = await askNumber("Chọn (1-3): ");
            if (t === 1) {
                const id = await askNumber("Nhập memberId: ");
                const m = lib.findMemberById(lib.members, id);
                console.log(m ? m.getDetails() : ">> Không tìm thấy thành viên.");
            }
            else if (t === 2) {
                const id = await askNumber("Nhập bookId: ");
                const b = lib.findBookById(lib.books, id);
                console.log(b ? b.getBookInfo() : ">> Không tìm thấy sách.");
            }
            else if (t === 3) {
                const id = await askNumber("Nhập borrowId: ");
                const r = lib.findRecordById(lib.records, id);
                console.log(r ? r.getDetails() : ">> Không tìm thấy phiếu mượn.");
            }
            else {
                console.log(">> Lựa chọn không hợp lệ.");
            }
            break;
        }
        case 10: {
            const bookId = await askNumber("Nhập bookId: ");
            lib.getBookSpecialOffers(bookId);
            break;
        }
        case 11: {
            console.log("Tạm biệt ~");
            rl.close();
            return;
        }
        default:
            console.log(">> Lựa chọn không hợp lệ.");
    }
    // lặp menu
    await mainMenu();
}
(async () => {
    console.log("Chào mừng đến với Ứng dụng Quản lý Thư viện (phiên bản ôn tập)!");
    await mainMenu();
})();
//# sourceMappingURL=index.js.map