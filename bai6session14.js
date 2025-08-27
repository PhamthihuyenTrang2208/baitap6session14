let manageProgram =[{
    name: "minanonihongo",
    author: "nhóm 3A Coporation",
    id: 5432123456,
    publish: 1998 
},
{
    name: "shin Kanzen Master",
    author: "3A Netwwork" ,
    id: 4324566589,
    publish: 2000
},
{
    name: "Sou Matome",
    athor: "Natsuko Fukuda",
    id: 8904567548,
    publish: 2005

}];
let userInput = prompt(`Quản lý sách:
    1.Thêm sách mới.
    2. Hiển thị danh sách.
    3. Tìm kiếm sách theo tên.
    4. Xóa tên theo id.
    5.Thoát.
    Nhập vào lựa chọn của bạn`);
switch(userInput){
case"1": {
    let name = prompt(`Hãy nhập vào tên sách`);
    let author = prompt(`Hãy nhập vào tác giả của sách ${name};`);
    let id = Number(prompt(`Hãy nhập vào mã id sách ${name}`));
    let publish = Number(prompt(`hãy nhập vào năm xuất bản ${name}`));
    let contact={
        name:name,
        author: author,
        id:id,
        publish: publish
    };
    manageProgram.push(contact);
    for(let index in manageProgram){
    console.log("name:"+manageProgram[index].name);
    console.log("author:"+manageProgram[index].age);
    console.log("publish:"+manageProgram[index].publish);}
}
break;
case"2":{
    for(let index in manageProgram){
   console.log("name:"+manageProgram[index].name);
    console.log("age:"+manageProgram[index].age);
    console.log("publish:"+manageProgram[index].publish);
}

}
break;
case"3":{
    let userInputName = prompt("hãy nhập vào tên sách.");
    for( book of manageProgram){
        let index= mannageProgram.indexOf(book.name);
        if(userInputName===index){
            console.log(mannageProgram.indexOf(book.name));
        }
        else{
            alert("Không tìm thấy sách bạn tìm kiếm.");
        }
    }
    break;

}
case"4":{
    let userInputId = Number(prompt("Hãy nhập vào mã sách cần xóa:"));
    for( let value of manageProgram){
            let index = manageProgram.findIndex(book=>book.id===userInputId);
            if(index!==-1){
            manageProgram.splice(index,1);
            alert("Đã xóa sách khỏi danh sách.");
            console.log(`Danh sách sau khi xóa`);
            display(manageProgram);
            break;
        }
        else {
            alert("mã sách đã nhập không tồn tại");
    }}
break;
}
case"5":{
    alert("chương trình kết thúc.");
    break;
}
default:
    alert("Lựa chọn khoong hợp lệ.");
}
function display(manageProgram){
     for(let index in manageProgram){
    console.log("name:"+manageProgram[index].name);
    console.log("author:"+manageProgram[index].author);
    console.log("publish:"+manageProgram[index].publish);}
}
