let quote = document.querySelector("#quote");
let btn = document.querySelector("#btn");
let author = document.querySelector("#author");
let quotes = [
    {
        text: "Success is earned.",
        author: "Ubaid"
    },
    {
        text: "Never give up.",
        author: "Muhammad Ali"
    },
    {
        text: "Practice makes perfect.",
        author: "Hasaan"
    },
    {
        text: "Believe in yourself.",
        author: "Rehan"
    }
];
btn.addEventListener("click", function(){
let random = Math.floor(Math.random() * quotes.length);
quote.innerText=quotes[random].text;
    author.innerText = "- " + quotes[random].author;
});