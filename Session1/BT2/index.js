const a = 5;
const arr = [1, 2, 3];

console.log("Giá trị ban đầu của a:", a);
console.log("Mảng ban đầu:", arr);

try {
    a = 10;
} catch (error) {
    console.log("Lỗi khi gán lại giá trị cho a:", error.message);
}
//them phan tu moi vao mang se khong loi, vi const chi khoa tham chieu
arr.push(4);
console.log("Mảng sau khi thêm phần tử:", arr);

// const khong cho gan lai bien hoan toan
//arr va obj co the thay doi gia tri ben trong
//=>const chi khoa tham chieu, khong khoa du lieu tro toi
