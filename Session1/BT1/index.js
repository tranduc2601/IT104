for (let i = 0; i < 5; i++) {
    console.log("Giá trị i trong vòng lặp:", i);
}
//dung try de thu truy cap i ngoai vong lap for
try {
    console.log("Giá trị i ngoài vòng lặp:", i);
} catch (error) {
    console.log("Lỗi:", error.message);
}

// =>
// bien i duoc khia bao bang let trong block scope  khong the truy cap ngoai vong lap
//truy cap ngoai vong lap for se bi loi "i is not defined"