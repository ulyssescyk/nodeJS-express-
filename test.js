
const nam = 'ulysses';
console.log(nam);


function countPositiveNumbers(arr) {
    let count = 0;
    for(let i=0;i<arr.length;i++){
        if(arr[i]>0){
            count+=1;
        }
    }

 return count;
}

console.log(countPositiveNumbers([1,2,3,-1,2,-4]));

function factorial(n) {
    // Validate input is a non-negative integer
    if (typeof n !== 'number' || !Number.isInteger(n) || n < 0) {
      throw new TypeError('Input must be a non-negative integer');
    }
  
    // Calculate factorial using iterative approach
    let result = 1;
    for (let i = 2; i <= n; i++) {
      result *= i;
    }
    return result;
  }

  console.log(factorial(10));

  function evenNumber(n){
    let start = n/2;
    let end =n;
    let count =start;
    let i =0;
    let way = 0
   do{
        way+=factorial(count)/(factorial(count-(i))*factorial(i));
        count=count+1;
        i=i+2;
        console.log(way);
    } while(i<=end)
    return way;
  }

  
  function  countStaircaseWays(n){
    let start = Math.round(n/2);
    let end =n;
    let count =start;
    let i =n%2;
    let way = 0
   do{
        way+=factorial(count)/(factorial(count-(i))*factorial(i));
        count=count+1;
        i=i+2;
        console.log(way);
    } while(i<=end)
    return way;
  }

  function optimalStaircase(n) {
    let a = 1, b = 1;
    for (let i = 2; i <= n; i++) {
      [a, b] = [b, a + b];
      console.log(b);
    }
    return b;
  }


  function optimalfor3Staircase(n) {
    let a = 1, b = 2, c = 4;
    for (let i = 3; i <= n; i++) {
      [a, b, c] = [b,c, a+b+c];
      console.log(c);
    }
    return c;
  }


  function fib(n) {
    if(n==1)return 1;
    if(n==2)return 1;
    return fib(n-1)+fib(n-2);
  }

  1,1,2,3,5,8,13,25

  function binarySearch(arr, value, left,right) {

  while (left <= right) {
    let middle = Math.floor((right + left)/2)

    if (arr[middle] === value) return middle

    if (arr[middle] < value) {
      binarySearch(arr, value, middle+1,right)
    }
    if (arr[middle] > value) {
      binarySearch(arr, value, left,middle - 1)
    }
  }

  return -1
}

binarySearch(arr, value, 0 ,arr.length - 1);