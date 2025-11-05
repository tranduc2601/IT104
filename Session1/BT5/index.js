const response = {
    data: {
        id: 1,
        title: "Destruct in JS",
        author:{
            name:"Dev",
            email:"Dev@gamil.com"
        },
    },
};

const extractData=({data})=>{
    const {title,author}=data;
    const {name: authorName, email:authorEmail}=author;
    console.log("Title:",title);
    console.log("Author:",author);
    console.log("AuthorName:",authorName);
    console.log("AuthorEmail:",authorEmail);
};

extractData(response);