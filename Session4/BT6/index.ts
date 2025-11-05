export{};
type Category ={
    id: string;
    name: string;
};
type Product={
    id: string;
    name: string;
    price: number;
    category: Category;
    discount?:number;
};

let listProduct: Product[]= [
    {
        id: "P01",
        name: "Ao so mi",
        price: 300000,
        category:{
            id:"M01",name:"Thoi trang nam"
        },
        discount: 20,
    },
    {
        id: "P01",
        name: "Ao so mi",
        price: 300000,
        category:{id:"C01",name:"Thoi trang nam"},
    },
    {
        id: "P03",
        name: "Giay the thao unisex",
        price: 399000,
        category:{id:"C03",name:"Phu kien"},
        discount: 5,
    },
];

const getFinalPrice=(product: Product): number=>{
    return product.discount?product.price-(product.price*product.discount)/100:product.price;
};

const printProductInfo=(product:Product):void=>{
    console.log(`Ten: ${product.name}`);
    console.log(`Gia goc: ${product.price.toLocaleString()} VND`);
    if(product.discount){
        console.log(`Gia sau khi giam: ${getFinalPrice(product).toLocaleString()} VND`);
    }
    console.log(`Danh muc: ${product.category.name}`);
    console.log("================================");
};

listProduct.forEach((p)=>printProductInfo(p));
