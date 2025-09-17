// Task 1: Login Message
// Function that returns a login message for a given username
function loginUserMessage(username) {
    return `${username} just logged in`;
    }
    console.log(loginUserMessage("Said")); // Output: 'Said just logged in'




   // Task 2: Welcome Message
    // Function that returns a welcome message for a given username
    function welcomeMessage(username) {
    return `Welcome, ${username}!`;
    }
    console.log(welcomeMessage("John")); // Output: 'Welcome, John!'




    // Task 3: Farewell Message
    // Function that returns a farewell message for a given username
    function farewellMessage(username) {
    return `Goodbye, ${username}!`;
    }
    console.log(farewellMessage("Alice")); // Output: 'Goodbye, Alice!'




    // Task 4: User Age Message
    // Function that returns a message stating the user's age
    function userAgeMessage(username, age) {
    return `${username} is ${age} years old`;
    }
    console.log(userAgeMessage("Emma", 25)); // Output: 'Emma is 25 years old'




   // Task 5: Full Name
    // Function that returns the full name for given first and last names
    function fullName(firstName, lastName) {
    return `${firstName} ${lastName}`;
    }
    console.log(fullName("John", "Doe")); // Output: 'John Doe'



   // Task 6: Product Price
    // Function that returns a message stating the price of a product
    function productPrice(product, price) {
    return `The price of ${product} is $${price}`;
    }
    console.log(productPrice("Laptop", 799)); // Output: 'The price of Laptop is $799'




   
    // Task 7: User Location
   // Function that returns a message stating where the user is from
 function userLocation(username, location) {
    return `${username} is from ${location}`;
    }
    console.log(userLocation("Anna", "Paris")); // Output: 'Anna is from Paris' 




    // Task 8: Meeting Schedule
// Function that returns a message indicating when the meeting is scheduled
function meetingSchedule(time) {
    return `The meeting is scheduled at ${time}`;
    }
    console.log(meetingSchedule("3 PM")); // Output: 'The meeting is scheduled at 3 PM'




    // Task 9: Event Countdown
    // Function that returns a countdown message for an event
    function eventCountdown(event, days) {
    return `Only ${days} days left until ${event}`;
    }
    console.log(eventCountdown("Christmas", 25)); // Output: 'Only 25 days left until Christmas'




    // Task 10: Book Info
    // Function that returns a message with the book's information
    function bookInfo(title, author) {
    return `The book "${title}" is written by ${author}`;
    }
    console.log(bookInfo("1984", "George Orwell")); // Output: 'The book "1984" is written by George Orwell'
    



    // 1. Sum of Two Numbers
function sum(a, b) {
    return a + b;
    }
    console.log("Sum:", sum(3, 5)); // Output: 8


    // 2. Check Even or Odd
    function isEven(number) {
     return number % 2 === 0;
    }
    console.log("Is Even (4):", isEven(4)); // Output: true
    console.log("Is Even (7):", isEven(7)); // Output: false


    // 3. Factorial of a Number
    function factorial(n) {
     let result = 1;
    for (let i = 1; i <= n; i++) {
     result *= i;
     }
    return result;
    }
    console.log("Factorial of 5:", factorial(5)); // Output: 120
    


   // 4. Reverse a String
function reverseString(str) {
    let reversed = '';
    for (let i = str.length - 1; i >= 0; i--) {
    reversed += str[i];
    }
     return reversed;
    }
    console.log("Reverse of 'hello':", reverseString("hello")); // Output: "olleh"

    



    // 5. Find the Largest Number in an Array
function largestNumber(arr) {
     let max = arr[0];
    for (let i = 1; i < arr.length; i++) {
    if (arr[i] > max) {
    max = arr[i];
    }
   }
    return max;
    }
    console.log("Largest Number:", largestNumber([1, 3, 7, 2, 5])); // Output: 7




    // 6. Convert Celsius to Fahrenheit
    function celsiusToFahrenheit(celsius) {
    return (celsius * 9/5) + 32;
    }
    console.log("30°C to Fahrenheit:", celsiusToFahrenheit(30)); // Output: 86
    

    // 7. Check for a Palindrome
function isPalindrome(str) {
     const len = str.length;
     for (let i = 0; i < len / 2; i++) {
    if (str[i] !== str[len - 1 - i]) {
     return false;
     }
  }return true;
    }
    console.log("Is 'racecar' a Palindrome?", isPalindrome("racecar")); // Output: true
    console.log("Is 'hello' a Palindrome?", isPalindrome("hello")); // Output: false
    



// 8. Calculate the Area of a Circle
function areaOfCircle(radius) {
    return Math.PI * radius * radius;
    }
   
 console.log("Area of Circle with radius 5:", areaOfCircle(5)); // Output: 78.53981633974483



    // 9. Count the Number of Vowels in a String
    function countVowels(str) {
     const vowels = 'aeiouAEIOU';
    let count = 0;
     for (let i = 0; i < str.length; i++) {
    if (vowels.includes(str[i])) {
   count++;
 }
    }
   return count;
    }
    console.log("Number of Vowels in 'hello':", countVowels("hello")); // Output: 2
    

    // 10. Remove Duplicates from an Array
function removeDuplicates(arr) {
    let unique = [];
   for (let i = 0; i < arr.length; i++) {
    if (!unique.includes(arr[i])) {
     unique.push(arr[i]);
     }
     }
     return unique;
    }
    console.log("Array without duplicates:", removeDuplicates([1, 2, 2]); 