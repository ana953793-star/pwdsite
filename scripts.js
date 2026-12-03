
let nome= 'Diario ISTEC';
const ano = 2026;
console.log (nome);
console.log(ano);

const titulo = 1;
//titulo=2;

//LISTA DE COMPRAS
const input =document.getElementById("list_input");
const button =document.getElementById("list_button");
const list =document.getElementById("list_items");

button.onclick=function(){
    if(input.value.trim() !== ""){
        const item =document.createElement("li");
        item.textContent= input.value;

        // Create the delete button
        const deleteBtn = document.createElement("button");
        deleteBtn.type = "button";
        deleteBtn.textContent = "Remover"; // or "X"
        
        // Remove this specific list item when clicked
        deleteBtn.onclick = function() {
            item.remove();
        };

        // Attach the delete button to the <li>, then the <li> to the <ul>
        item.appendChild(deleteBtn);
        list.appendChild(item);
        
        //APAGAR A TEXTBOX AUTOMATICO   
        input.value = "";
    }
}

