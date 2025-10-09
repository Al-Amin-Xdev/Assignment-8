
// Get App id from Local storage

const GetItemFromLs = ()=>{
    const Array = localStorage.getItem('AppCart');

    if(Array){

        const ParsedArray = JSON.parse(Array);
        return ParsedArray;
    }
    else{
        return [];
    }
};

// Add Item To local Storage

const AddToLs = (AppId)=>{

    const LocalStorageItem = GetItemFromLs();

    if(LocalStorageItem.includes(AppId)){
        alert("This App is Already Installed");
    }
    else{
        LocalStorageItem.push(AppId);
        const UpdatedIdArray = JSON.stringify(LocalStorageItem);
        localStorage.setItem('AppCart', UpdatedIdArray);
    }

};

export {AddToLs , GetItemFromLs}