const readline = require('readline');

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

rl.question('Enter a number (task 1), a name (task 2), or a comma-separated array (task 3): ', (input) => {
  input = input.trim();

  if (input === '') {
    rl.close();
    return;
  }

  if (!isNaN(input)) {
    // Task 1: If the entered number is greater than 7, then print "Hello"
    if (Number(input) > 7) {
      console.log('Hello');
    }
  } else if (input.includes(',')) {
    // Task 3: There is a numeric array at the input, it is necessary to output array elements that are multiples of 3 
    for (const item of input.split(',')) {
      const value = item.trim();
      if (value !== '' && !isNaN(value) && Number(value) % 3 === 0) {
        console.log(value);
      }
    }
  } else {
    // Task 2: If the entered name matches "John", then output "Hello, John", if not, then output "There is no such name" 
    if (input === 'John') {
      console.log('Hello, John');
    } else {
      console.log('There is no such name');
    }
  }

  rl.close();
});
