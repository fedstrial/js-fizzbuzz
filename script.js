const length = 100;
let result;

for (let i = 1; i < length + 1; i++) {
    result = i;

    if (i % 5 === 0 && i % 3 === 0) {
        result = "FizzBuzz"
    } else if (i % 5 === 0) {
        result = "Buzz"
    } else if (i % 3 === 0) {
        result = "Fizz"
    }

    console.log(result);
}