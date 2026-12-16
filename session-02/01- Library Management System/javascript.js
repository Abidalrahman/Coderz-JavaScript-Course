function processLoans(books, requests) {
  let borrowed = [];
  let rejected = [];
  let newarray = copyBooks(books);
  for (let r = 0; r < requests.length; r++) {
    let found = false;
    for (let b = 0; b < newarray.length; b++) {
      if (newarray[b].id === requests[r]) {
        found = true;
        if (newarray[b].copies > 0) {
          borrowed.push(requests[r]);
          newarray[b].copies = newarray[b].copies - 1;
        } else {
          rejected.push({ id: requests[r], reason: "Out of Stock" });
        }
        break;
      }
    }
    if (!found) {
      rejected.push({ id: requests[r], reason: "Not Found" });
    }
  }
  return {
    books: newarray,
    borrowed: borrowed,
    rejected: rejected,
  };
}
function copyBooks(books) {
  let newarray = [];
  for (let i = 0; i < books.length; i++) {
    let newbooks = { ...books[i] };
    newarray.push(newbooks);
  }
  return newarray;
}
const books = [
  { id: 101, title: "JavaScript", copies: 2 },
  { id: 102, title: "CSS", copies: 0 },
  { id: 103, title: "HTML", copies: 1 },
];
const requests = [103, 101, 103, 999, 102];
console.log(processLoans(books, requests));
