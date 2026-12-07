//Henny+
//1
function sumThree(a, b, c) { 
    return a + b + c;
};
console.log(sumThree(3, 5, 2));
//2
function isNegative(num){
    if(num>=0){
        return true;
    }
    else return false;
};
console.log(isNegative(-2));
//3
function multiply(a,b){
    return a*b;
};
console.log(multiply(2, 4));
//4
function isInteger(num){
    return Number.isInteger(num);
}
console.log(isInteger(4.5))
//5
function percentage(total, percent){
    return percent/total*100
}
console.log(percentage(55, 11));
//string
//1
function lastChar(str){
    return str[str.length - 1];
};
console.log(lastChar("Design"));
//2
function toLower(str){
    return str.toLowerCase();
};
console.log(toLower("AUPPRB"));
//3
function contains(str, Substr){
    return str.includes(Substr);
};
console.log(contains("privet ya gleb", "ya"));
//4
function repeatTwice(str){
    return str + " " + str;
}
console.log(repeatTwice("i love webdesign"));
//5
function trimSpaces(str){
return str.trim()
}
console.log(trimSpaces(" ASDASDDas "))
//bolean
//1
function andNot(a, b){
    return a && !b;
}
console.log(andNot(true, true));
//2
function isTrue(value){
    return value===true
}
console.log(isTrue(false));
//3
function isSame(a,b){
    return a===b
}
console.log(isSame(false, false));
//4
function xor(a,b){
    return (a || b) && !(a && b);
}
console.log(xor(true, false));
//5
function toggle(value){
    return !value;
}
console.log(toggle(true));
//objects
//1
function hasKey(obj, key) {
  return Object.hasOwn(obj, key);
}
console.log(hasKey({ name: "gleb", age: 20 }, "age")); 
//2 
function getKeys(obj) {
  return Object.keys(obj).join(", ");
}
console.log(getKeys({ name: "gleb", age: 20, city: "minsk" }));
//3 
function isEqual(obj1, obj2) {
  return JSON.stringify(obj1) === JSON.stringify(obj2);
}
console.log(isEqual({ name: "gleb", age: 19 }, { name: "gleb", age: 19 }));
//4 
function removeKey(obj, key) {
  delete obj[key];
  return obj;
}
console.log(removeKey({ a: 1, b: 2 }, "a")); 
//5
function isValueEqual(obj, key, value) {
  return obj[key] === value;
}
console.log(isValueEqual({ name: "gleb" }, "name", "gleb"));
//massives
//1
function createArray(start, end) {
  const result = [];
  for (let i = start; i <= end; i++) {
    result.push(i);
  }
  return result;
}
console.log(createArray(1, 5)); 
//2
function contains(array, element) {
  return array.includes(element);
}
console.log(contains([1, 2, 3], 5));
//3
function getLength(array) {
  return array.length;
}
console.log(getLength([10, 20, 30]));
//4
function addToEnd(array, element) {
  array.push(element);
  return array;
}
console.log(addToEnd([1, 2], 3));
//5
function getLastElement(array) {
  return array[array.length - 1];
}
console.log(getLastElement([1, 2, 3]));
//forEach
//1
function logElements(array) {
  array.forEach((item) => {
    console.log(item);
  });
}
logElements(["g", "l", "e", "b"]);
//2
function sumArray(array) {
  let sum = 0;
  array.forEach((num) => {
    sum += num;
  });
  return sum;
}
console.log(sumArray([1, 2, 3, 4]));
//3
function toUpperCase(array) {
  array.forEach((str) => {
    console.log(str.toUpperCase());
  });
}
toUpperCase(["люблю", "вебдизайн"]);
//4
function countNegatives(array) {
  let count = 0;
  array.forEach((num) => {
    if (num < 0) {
      count++;
    }
  });
  return count;
}
console.log(countNegatives([-1, 5, -3, -7, 8]));
//5
function logEven(array) {
  array.forEach((num) => {
    if (num % 2 === 0) {
      console.log(num);
    }
  });
}
logEven([1, 2, 3, 4, 5, 6]);
//map
//1
function squareNumbers(array) {
  return array.map((num) => num * num);
}
console.log(squareNumbers([2, 5, 1, 4]));
//2
function doubleElements(array) {
  return array.map((num) => num * 2);
}
console.log(doubleElements([4, 2, 8]));
//3
function getFirstLetters(array) {
  return array.map((str) => str[0]);
}
console.log(getFirstLetters(["глеб", "ваня", "егор"]));
//4
function addPrefix(array, prefix) {
  return array.map((str) => prefix + str);
}
console.log(addPrefix(["ваня", "егор"], "крутой "));
//5
function numbersToStrings(array) {return array.map((num) => String(num));
}
console.log(numbersToStrings([1, 2, 3]));
function findNegative(array){
  const result = [];
   array.map((num) => {
           if (num < 0){
            result.push(num);
           }
  });
  return result;
}
console.log(findNegative([1, -2, -5, 2, -7]));