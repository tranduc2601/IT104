let phoneBooks=[];
const addContact=(name,phone,email)=>{
    const contact={name,phone,email};
    phoneBooks.push(contact);
    console.log(`Da them lien he: ${name}`);
};

const displayContact=()=>{
    console.log("Danh ba hien tai: ");
    phoneBooks.forEach((contact,index)=>{
        console.log(`${index+1}. Ten: ${contact.name}, SDT: ${contact.phone},Email: ${contact.email}`);
    });
};

addContact("Nguyen An","0123456789","an@example.com");
addContact("Le Nam","0987654321","nam@example.com");
displayContact();