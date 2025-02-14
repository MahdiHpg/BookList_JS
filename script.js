const $ = document;

let inputsForm = $.getElementById("inputsForm");
let inputTitle = $.getElementById("inputTitle");
let inputAuthor = $.getElementById("inputAuthor");
let inputYear = $.getElementById("inputYear");
let btnSubmitBook = $.getElementById("btnSubmitBook");
let tblBooks = $.getElementById("tblBooks");
let tblBooksBody = $.getElementById("tblBooks").children[1];

let booksList = [];

(function checkLocalStorage() {
  const isExistData = localStorage.getItem("mahdiHp-js-booksList");
  if (isExistData) {
    booksList = JSON.parse(isExistData);
    // console.log(JSON.parse(isExistData));
    setDataToTable(booksList);
  } else {
    booksList = [];
  }
})();

function formHandler(e) {
  e.preventDefault();

  const canSubmit = [
    inputTitle.value,
    inputAuthor.value,
    inputYear.value,
  ].every(Boolean);
  //   console.log(canSubmit);

  if (canSubmit) {
    const newBook = {
      id: booksList.length,
      title: inputTitle.value,
      author: inputAuthor.value,
      year: inputYear.value,
    };

    booksList.push(newBook);
    localStorage.setItem("mahdiHp-js-booksList", JSON.stringify(booksList));
    setDataToTable(booksList);
    // console.log(booksList);

    inputTitle.value = "";
    inputAuthor.value = "";
    inputYear.value = "";
  }
}

function setDataToTable(arr) {
  tblBooksBody.innerHTML = "";
  arr.map((book, index) => {
    const newTr = $.createElement("tr");
    newTr.setAttribute("id", `book-${index}`);

    const newTdTitle = $.createElement("td");
    newTdTitle.innerHTML = book.title;

    const newTdAuthor = $.createElement("td");
    newTdAuthor.innerHTML = book.author;

    const newTdYear = $.createElement("td");
    newTdYear.innerHTML = book.year;

    newTr.append(newTdTitle, newTdAuthor, newTdYear);

    tblBooksBody.appendChild(newTr);
  });
}

inputsForm.addEventListener("submit", formHandler);
