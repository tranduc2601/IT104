export{};
class Account {
  public id: number;
  public userName:string;
  public isLogin: boolean;
  public role: string;
  private password: string;


  constructor(id:number,userName:string,password:string,role:string){
    this.id=id;
    this.userName=userName;
    this.password=password;
    this.isLogin=false;
    this.role=role;
  }
  public login(password:string):void{
    if(this.password===password){
      this.isLogin=true;
      console.log(`${this.userName} da dang nhap thanh cong`);
    }else{
      console.log("Sai mat khau");
    }
  }
  public logout():void{
    this.isLogin=false;
    console.log(`${this.userName} da dang xuat`);
  }
}

class UserAcc extends Account{
  public status:"active"|"banned";

  constructor(id:number,userName:string,password:string){
    super(id,userName,password,"user");
    this.status="active";
  }
  public override login(password:string):void{
    if(this.status==="banned"){
      console.log(`${this.userName} da bi khoa, khong the dang nhap`);
      return;
    }
    super.login(password);
  }
}
class AdminAcc extends Account{
    constructor(id:number,userName:string,password:string){
        super(id,userName,password,"admin");

    }
    public banUser(user:UserAcc):void{
        user.status="banned";
        console.log(`Nguoi dung ${user.userName} da bi khoa`);
    }
}
const user1=new UserAcc(1,"John","1234");
const admin =new AdminAcc(99,"Boss","admin");

user1.login("1234");
admin.banUser(user1);
user1.login("1234");