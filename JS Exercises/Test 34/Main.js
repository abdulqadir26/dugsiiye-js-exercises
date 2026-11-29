const list = document.querySelector('.list');
console.log(list);

function AddItem() {
    const NewItem = document.createElement('li');
    NewItem.textContent = 'New Item';
    list.appendChild(NewItem);

}

function RemoveItem() {
    if (list.lastChild) {
        list.removeChild(list.lastChild);
    }else {
        alert("Waa ka xumahay! waxaa tirto kuuma harin");
    }
}

// Create a function that calculates the total price of two products 