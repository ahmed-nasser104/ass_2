// ملحوظة بالنسبة لسؤال البونص عشان مخدتش دردته المرة الي فاتت انا بحل السؤال بطريقتي مش بطريقة لييت كود
//  عشان هو عايزها بطريقة تانية عشان كدا مش بيشتغل عل لييت كود بس هو كفكرة في هو صح المفروض

const array = [3, 1, 2, 5, 4];
console.log("default array: ");
console.log(array);
const missingNumber = [];
function getMissingNumber() {
  for (let i = 1; i < 10; i++) {
    if (!array.includes(i)) {
      missingNumber.push(i);
    }
  }
  return missingNumber;
}
const resultOfMissingNumber = getMissingNumber();
console.log("missing parts in array: ");
console.log(resultOfMissingNumber);
const target = 3;
const getKth = () => {
  return resultOfMissingNumber[target - 1];
};
console.log("The " + target + "rd missing number is: ");
console.log(getKth());
