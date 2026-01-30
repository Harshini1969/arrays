let arr=[
    { id: 1, name: "Alice Johnson", age: 28, salary: 55000 },
  { id: 2, name: "Bob Smith", age: 34, salary: 62000 },
  { id: 3, name: "Charlie Brown", age: 26, salary: 48000 },
  { id: 4, name: "Diana Green", age: 30, salary: 70000 },
  { id: 5, name: "Ethan White", age: 29, salary: 53000 },
  { id: 6, name: "Fiona Black", age: 32, salary: 60000 }
    
]

/*arr.forEach(function(item,ind,arr){
    console.log(arr);
})*/

//1. After 1000 Increment 

arr.forEach(function (item, ind, arr) {
  item.salary = item.salary + 1000;
});

console.log("After 1000 increment:", arr); 

// 2. Find all employees whose salary > 50000

let h = arr.filter(function (item, ind, arr) {
  if (item.salary > 50000) {
    return true;
  }
});
console.log("Salary > 50000:", h);  

// 3. Find the name of employee whose id = 3

let t = arr.find(function (item, ind, arr) {
  if (item.id == 3) {
    return true;
  }
});

console.log("Emp with id=3:", t ? t.name : "Not Found"); 

//  4. Find sum of salary of all employees

let d = arr.reduce(function (sum, item) {
  return sum + item.salary;
}, 0);

console.log("Total salary:", d); 

// 5. Sum of salaries ≤ 50000

let rv = arr.filter(function (item) {
    return item.salary <= 50000;
  })
  let r= rv.reduce(function (sum, item) {
    return sum + item.salary;
  }, 0);

console.log("Sum of salary <= 50000:", r); 

//6. Find all emp names whose salary > 50000 after +10000


let p= arr.map(function (item) {
    item.salary = item.salary + 10000;
    return item; 
  })
  let b= p.filter(function (item) {
    return item.salary > 50000;
  })
  let a= b.map(function (item) {
    return item.name;
  });

console.log("Names after 10000 increment with salary > 50000:", a); 



// 7. String of all emp names with comma separation

 let c = arr.map(function (item) {
  return item.name;
});

let result = c.join(", ");
console.log("All employee names:", result);  
