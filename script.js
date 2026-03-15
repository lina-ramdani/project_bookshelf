
function add() {
    let title = document.getElementById("titre").value ;
    let author= document.getElementById("auteur").value ;
    let sumary = document.getElementById("resume").value ;
    let p_date = document.getElementById("pdate").value ;
    let w_date = document.getElementById("wdate").value ;
    let link = document.getElementById("lien").value ;

    if(title === "" || author === "" || sumary === "" || p_date === "" || w_date === "" || link === "") {
        alert("Veuillez remplir tous les champs");
        return;
    }



    let book = document.createElement("div");
    book.className = "book_prev";

    book.innerHTML = `
    <h2>${title}</h2>
    <p> <b>Author name:</b> ${author} </p>
    <p> <b>Summary:</b> ${sumary} </p>
    <p> <b>Publication Date:</b> ${p_date} </p> 
    <p> <b>Written Date:</b> ${w_date} </p>
    <a class="lien_doc" href="${link}"> Open document link </a> <br> <br>
    <button class="btn_del" onclick='deleteBook(this)'>Delete</button>
    `
    document.getElementById("books").appendChild(book) ;
}


function deleteBook(button){
    button.parentElement.remove();
}

