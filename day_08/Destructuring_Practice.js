let book = {
  title: "Atomic Habits",
  pages: 320,
  authors: ["James Clear", "Other"]
};

let { title, pages, year = 2018 } = book;
let [firstAuthor] = book.authors;
console.log(title, pages, year);
console.log(firstAuthor);
