// const wrapper = document.getElementById("wrapper");
// console.log(wrapper);

// let books = document.getElementsByClassName("name");
// console.log(books);
// console.log(Array.isArray(Array.from(books)));

// const liTag = document.getElementsByTagName("li");
// console.log(liTag);

// const pageBanner = document.querySelector("#page-banner");
// console.log(pageBanner);

// const ulTag = document.querySelector("ul");
// console.log(ulTag);

// const deleteTag = document.querySelector(".delete");
// console.log(deleteTag);

// const ulTag = document.querySelector("#book-list ul");

// ulTag.addEventListener("click", (event)=> {
//     console.log(event);
//     if(event.target.className === "delete"){
//         let liTag = event.target.parentElement;
//         liTag.remove();
//     }
// })

// const form = document.getElementById("add-book");
// console.log(form);

// form.addEventListener("submit", (event) => {
//     event.preventDefault();
    
// })

// Task 1: Add a new book to the list when the form is submitted
// form.addEventListener("submit", (event) => {
//     event.preventDefault();
    
//     const bookName = document.getElementById("book-name").value;
//     const liTag = document.createElement("li");
//     liTag.innerHTML = `<span class="name">${bookName}</span> <span class="delete">delete</span>`;
//     ulTag.appendChild(liTag);
// })

// Task 2: Search for a book in the list and highlight it
// const searchInput = document.getElementById("search-book");
// console.log(searchInput);

// searchInput.addEventListener("input", (event) => {
//     const searchTerm = event.target.value.toLowerCase();
//     const books = ulTag.getElementsByTagName("li");
    
//     Array.from(books).forEach((book) => {
//         const bookName = book.querySelector(".name").textContent.toLowerCase();
//         if (bookName.includes(searchTerm)) {
//             book.style.backgroundColor = "yellow"; // Highlight the book
//         } else {
//             book.style.backgroundColor = ""; // Remove highlight
//         }
//     });
// });

const searchForm = document.getElementById("search-books");
const searchInput = searchForm.search;
const ulTag = document.querySelector("#book-list ul");

searchForm.addEventListener("submit", (event) => {
    event.preventDefault();
});

searchInput.addEventListener("input", (event) => {
    const searchTerm = event.target.value.toLowerCase();
    const books = ulTag.getElementsByTagName("li");
    
    Array.from(books).forEach((book) => {

        const bookName = book.querySelector(".name").textContent.toLowerCase();

        if (bookName.includes(searchTerm)) {
            book.style.display = ""; 
        } else {
            book.style.display = "none";
        }
    });
});
console.log(searchForm);
console.log(searchInput);
console.log(ulTag);