type Book= {
    title: string
    author: string
    isAvailable: boolean
}
const title :string= "Harry potter"
const author :string= "J. K. Rowling"
const isAvailable: boolean = true

const book:Book = {title, author, isAvailable}

function getBookInfo(title:string,author:string):string{
    return title+ " - " +author
}

const getAvailabilityMessage= (isAvailable:boolean):string=>{
    if (isAvailable) {
        return "Книга доступна"
    }
        return  "Книга выдана"
    }
function describeBook(book:Book):string{
    return getBookInfo(book.title,book.author)
}
console.log(describeBook(book))
console.log(getBookInfo(title,author))
console.log(getAvailabilityMessage(true))
console.log(getAvailabilityMessage(false))
