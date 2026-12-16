// bill.js - split the bill between friends
const billText = "87";
const friends = 4;
const wallet = 25;

const bill = Number(billText);
const leftover = bill % friends;
const share = (bill - leftover) / friends;

console.log(`Bill: ${bill}`);
console.log(`Each friend pays: ${share}`);
console.log(`Leftover: ${leftover}`);

const isEven = friends % 2 === 0;
console.log(`Friends count is even: ${isEven}`);

const canPay = wallet >= share && bill > 0;
console.log(`I can pay my share: ${canPay}`);

// NaN - "ten" is a word, not digits, so it can't become a number
console.log(Number("ten"));