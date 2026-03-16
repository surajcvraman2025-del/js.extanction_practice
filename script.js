


let ls = document.querySelector('.ls');
let My_leads = [];
const Input_El = document.getElementById("Input_el");       //Input tag box const 


const button = document.querySelector('.Input_buttom');  //button const using query selector to select the button with class name "Input_buttom".

   button.addEventListener('click',function() {       //add event listener to the button and listen for click event.
  console.log("Button clicked!" + " This is an event listener.");
}

);
button.addEventListener('click', function() {
  My_leads.push(Input_El.value);            //push some thing into the array but valueis = input tag html.
 Input_El.value = "";                       //after pushing the value into the array we want to clear the input field so we set it to empty tring.
  console.log(My_leads);  
  renderLeads();                   //print the array in the console to check if the value is added or not.
});

let clear_buttom = document.querySelector('.Input_buttom:nth-child(3)');  //select the clear button using nth-child selector.

clear_buttom.addEventListener('click', function() {         //add event listener to the clear button.

  My_leads = [];   
  Input_El.value = "";              //clear the array by setting it to an empty array.
  console.log(My_leads);
      ls.textContent = "";
         //print the array in the console to check if it is cleared or not.
});

function renderLeads() {  
  
  for (let i = 0; i < My_leads.length; i++) {    //loop through the array and render the leads in the unordered list.
      console.log(My_leads[i]);                     //print each lead in the console to check if it is rendered or not.

        //grab the div with class name "ls" and store it in a variable "ls".
      ls.textContent += My_leads[i] + " ";     // console the my leads array and add a space after each lead to separate them in the div.   
      
                                                            //select the unordered list using query selector.

                                                            //function to render the leads in the unordered list.

}
};renderLeads();





 