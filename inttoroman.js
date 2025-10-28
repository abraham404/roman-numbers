/*
Seven different symbols represent Roman numerals with the following values:

Symbol	Value
I	1
V	5
X	10
L	50
C	100input-number
D	500
M	1000
*/

const input = document.getElementById("input-number");
const label = document.getElementById("show-roman");

input.addEventListener("input", () => {
    if (input.value > 3999) {
        alert("El número máximo permitido es 3999");
        input.value = "";
    }

    if (input.value === "") {
        // Desaparece el label si está vacío
        label.style.opacity = 0;
        label.textContent = "";
        return;
    }

    // Cambiamos el contenido
    label.textContent = intToRoman(input.value);

    // Aplicamos efecto de desvanecido
    label.style.opacity = 0;
    requestAnimationFrame(() => {
        label.style.opacity = 1;
    });
});

 


const intToRoman = (num) => {
    const arrayNumbers = numberToArrayNumber(num)
    let romanNumber = "";   
    
    for(let i = 0; i < arrayNumbers.length; i++){
        let num = arrayNumbers[i];
        while(num > 0){
            if(num >= 1000){
                
                romanNumber += "M";
                num -= 1000;

            }else if(num === 900){
                
                romanNumber += "CM";
                num -= 900; 
            
            }else if(num === 400){
                
                romanNumber += "CD";
                num -= 400;

            }else if(num >= 500){
            
                romanNumber += "D";
                num -= 500;
            
            }else if(num >= 100){

                romanNumber += "C";
                num -= 100;

            }else if(num === 90){
                
                romanNumber += "XC";
                num -= 90;
            
            }else if(num === 40){

                 romanNumber += "XL";
                num -= 40;

            }else if(num >= 50){
                
                romanNumber += "L";
                num -= 50;
            
            }else if(num >= 10){

                romanNumber += "X";
                num -= 10;

            }else if(num === 9){
                
                romanNumber += "IX";
                num -= 9;

            }else if(num === 4){

                romanNumber += "IV";
                num -= 4;

            }else if(num >= 5){

                romanNumber += "V"
                num -= 5;

            }else if (num >= 1){

                romanNumber += "I";
                num -= 1;
;
            }
        }

    }
    

    return romanNumber;
}


const numberToArrayNumber = (number) => {
   const  result = number.toString().split('').map(Number);
   
   let multy = 1;

   for(let i = result.length - 1; i >= 0; i--){
    result[i] *= multy;

    multy *=10; 

   }

    return result;
}

console.log(intToRoman(2323));
console.log(intToRoman(356));
console.log(intToRoman(123));
console.log(intToRoman(2489));
console.log(intToRoman(789));
console.log(intToRoman(362));
console.log(intToRoman(3459));
console.log(intToRoman(2485));
console.log(intToRoman(4));
console.log(intToRoman(1499));

