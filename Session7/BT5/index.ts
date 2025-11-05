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
  public login(inputUser:string,inputPass:string):void{
    if(this.userName===inputUser&&this.password===inputPass){
      this.isLogin=true;
      console.log("Dang nhap thanh cong");
    }else{
      console.log("Dang nhap that bai");
    }
  }
  public logout():void{
    if(this.isLogin){
      this.isLogin=false;
      console.log("Dang xuat thanh cong");
    }else{
      console.log("Ban chua dang nhap");
    }
  }
}

class UserAcc extends Account{
  public status:string;

  constructor(id:number,userName:string,password:string,role:string,status:string){
    super(id,userName,password,role);
    this.status=status;
  }
  public login(inputUser:string,inputPass:string):void{
    if(this.status==="banned"){
      console.log("Tai khoan da bi khoa");
      return;
    }
    super.login(inputUser,inputPass);
  }
}
const acc1=new UserAcc(1,"mduc","tmd123","user","active");
acc1.login("mduc","tmd123");
acc1.logout();

const acc2=new UserAcc (2,"admin","admin123","admin","banned");
acc2.login("admin","admin123");