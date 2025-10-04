console.log('hi')
let myArray=[10,20,30,40,50,60,70,80,90,100]


for(let i=0;i<myArray.length;i++){
    document.write(`${myArray[i]} <br>`)
}


function getElement(){
   let element= document.getElementById('element').value
   if(element<myArray.length && typeof parseInt(element)==='number' && element>=0){
     alert(myArray[element])
   }
   else{
    alert('please provide a valid input')
   }
  

}