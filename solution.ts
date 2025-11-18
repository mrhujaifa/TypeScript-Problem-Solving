//>1
type FormatType = string | number | boolean;

const formatValue = (input: FormatType): string | number | boolean => {
  if (typeof input === "string") {
    return input.toUpperCase();
  }

  if (typeof input === "number") {
    return input * 10;
  }
  if (typeof input === "boolean") {
    return input ? false : true;
  }

  return "";
};

const res1 = formatValue("hello world");
const res2 = formatValue(5);
const res3 = formatValue(false);
console.log(res2);

//>2
type GetLengthType = string | number[];
const getLength = (input: GetLengthType): number => {
  if (typeof input === "string") {
    return input.length;
  }
  if (Array.isArray(input)) {
    return input.length;
  }
  throw new Error("Invalid input type");
};

const getLengthString = getLength("typescript");
const getLengthArr = getLength([10, 20, 30, 40]);

//>3

class Person {
  name: string;
  age: number;
  constructor(name: string, age: number) {
    this.name = name;
    this.age = age;
  }

  getDetails(): string {
    const name = this.name;
    const age = this.age;
    const result = `'Name: ${name}, Age: ${age}'`;
    return result;
  }
}

const person1 = new Person("John Doe", 30);
const person2 = new Person("Alice", 25);

//> 4

type BooksType = {
  title: string;
  rating: number;
}[];

const books: BooksType = [
  { title: "Book A", rating: 4.5 },
  { title: "Book B", rating: 3.2 },
  { title: "Book C", rating: 5.0 },
];

const filterByRating = (books: BooksType): BooksType => {
  return books.filter((book) => book.rating >= 4);
};

const result = filterByRating(books);

//> 5

type UserType = {
  id: number;
  name: string;
  email: string;
  isActive: boolean;
}[];

const users: UserType = [
  { id: 1, name: "Rakib", email: "rakib@example.com", isActive: true },
  { id: 2, name: "Asha", email: "asha@example.com", isActive: false },
  { id: 3, name: "Rumi", email: "rumi@example.com", isActive: true },
];

const filterActiveUsers = (users: UserType): UserType => {
  const filterIsActive = users.filter((user) => {
    if (user.isActive === true) {
      return [user];
    }
  });
  return filterIsActive;
};

const isActiveUser = filterActiveUsers(users);

//> 6

interface Book {
  title: string;
  author: string;
  publishedYear: number;
  isAvailable: boolean;
}

const myBook: Book = {
  title: "The Great Gatsby",
  author: "F. Scott Fitzgerald",
  publishedYear: 1925,
  isAvailable: true,
};

const printBookDetails = (myBook: Book): void => {
  console.log(
    `Title: ${myBook.title}, Author: ${myBook.author}, Published: ${
      myBook.publishedYear
    }, Available: ${myBook.isAvailable ? "Yes" : "No"}`
  );
};

const printBook = printBookDetails(myBook);

//> 7
type ItemsType = number[];
const getUniqueValues = (arr1: ItemsType, arr2: ItemsType): ItemsType => {
  const allItemsNum: ItemsType = [];
  let index = 0;

  for (let i = 0; i < arr1.length; i++) {
    allItemsNum[index] = arr1[i];

    index = index + 1;
  }

  for (let i = 0; i < arr2.length; i++) {
    allItemsNum[index] = arr2[i];
    index = index + 1;
  }

  const unique: ItemsType = [];
  let uniqueCount = 0;

  for (let i = 0; i < allItemsNum.length; i++) {
    let alreadyHave = false;

    for (let j = 0; j < uniqueCount; j++) {
      if (allItemsNum[i] === unique[j]) {
        alreadyHave = true;
        break;
      }
    }

    if (alreadyHave === false) {
      unique[uniqueCount] = allItemsNum[i];
      uniqueCount = uniqueCount + 1;
    }
  }
  const finalResult: ItemsType = [];
  for (let i = 0; i < uniqueCount; i++) {
    finalResult[i] = unique[i];
  }

  return finalResult;
};

const array1 = [1, 2, 3, 4, 5];
const array2 = [3, 4, 5, 6, 7];

let getUniqueget = getUniqueValues(array1, array2);

//> 8

type Products = {
  name: string;
  price: number;
  quantity: number;
  discount?: number;
}[];

const calculateTotalPrice = (products: Products): number => {
  if (products.length === 0) {
    return 0;
  }

  const individualTotals = products.map((product) => {
    const { price, quantity, discount } = product;
    const total = price * quantity;

    if (discount) {
      const discountPrice = total * (1 - discount / 100);
      return discountPrice;
    }

    return total;
  });

  const finalTotal = individualTotals.reduce((sum, item) => sum + item, 0);

  return finalTotal;
};

const products: Products = [
  { name: "Pen", price: 10, quantity: 2 },
  { name: "Notebook", price: 25, quantity: 3, discount: 10 },
  { name: "Bag", price: 50, quantity: 1, discount: 20 },
];

const calculateTotalProductPrice = calculateTotalPrice(products);
