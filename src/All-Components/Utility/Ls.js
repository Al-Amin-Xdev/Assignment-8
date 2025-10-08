
const getItemFromCard =(cartName)=>{
    const getItem = localStorage.getItem(cartName);

    if(getItem){
        const storedItem = JSON.parse(getItem);
        return storedItem;
    }
    else{
        return [];
    }
}



const addToCard =(cartName, id)=>{

    const itemArray = getItemFromCard();


    if(itemArray.includes(id)){
        alert("This App is Already in Applist");
    }
    else{
        itemArray.push(id);
        console.log(itemArray);
        const newArr = JSON.stringify(itemArray);
        localStorage.setItem(cartName, newArr);
        
    }

}

export {addToCard, getItemFromCard}