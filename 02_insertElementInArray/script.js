
function InsertElement(){
let myArray = [10, 20, 30, 40, 50, 60, 70];

let newElement = parseInt(document.getElementById('newElement').value)

let position = document.getElementById('position').value;

console.log(myArray);

for (let i = myArray.length - 1; i >= 0; i--) {
  // console.log(myArray[i])

  if (i >= position) {
    myArray[i + 1] = myArray[i];
    if(i==position){
        myArray[i]=newElement
    }
  }
}
console.log(myArray);
}

// inbuild JS method =>splice

let items=[10,20,30,40,50,60]

items.splice(3,0,1000)
console.log(items)
