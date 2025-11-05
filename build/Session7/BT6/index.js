"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class Account {
    constructor(id, userName, password, role) {
        this.id = id;
        this.userName = userName;
        this.password = password;
        this.isLogin = false;
        this.role = role;
    }
    login(password) {
        if (this.password === password) {
            this.isLogin = true;
            console.log(`${this.userName} da dang nhap thanh cong`);
        }
        else {
            console.log("Sai mat khau");
        }
    }
    logout() {
        this.isLogin = false;
        console.log(`${this.userName} da dang xuat`);
    }
}
class UserAcc extends Account {
    constructor(id, userName, password) {
        super(id, userName, password, "user");
        this.status = "active";
    }
    login(password) {
        if (this.status === "banned") {
            console.log(`${this.userName} da bi khoa, khong the dang nhap`);
            return;
        }
        super.login(password);
    }
}
class AdminAcc extends Account {
    constructor(id, userName, password) {
        super(id, userName, password, "admin");
    }
    banUser(user) {
        user.status = "banned";
        console.log(`Nguoi dung ${user.userName} da bi khoa`);
    }
}
const user1 = new UserAcc(1, "John", "1234");
const admin = new AdminAcc(99, "Boss", "admin");
user1.login("1234");
admin.banUser(user1);
user1.login("1234");
//# sourceMappingURL=index.js.map