export {};

let firstName: string = "Jeffin";
let lastName: string = "Yohannan";

let greet = (first: string, last: string): string => {
    return `Hello ${first} ${last}`;
};

console.log(greet(firstName, lastName));