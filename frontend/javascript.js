const title=document.createElement("div");
title.classList.add("title");
title.textContent="ETCH-A-SKETCH";
document.body.append(title);
//--------------------------------------------------------------


const wrapper=document.createElement("div");
wrapper.classList.add("wrapper");
const fragment1=document.createDocumentFragment();

for(let i=0;i<=16;i++){
//--------------------------------------------------------------
const wrappe=document.createElement("div");
wrappe.id='wrapper';
document.body.append(wrappe);
const fragment=document.createDocumentFragment();

for(let i=0;i<=16;i++){
    let newBox=document.createElement("div")
    newBox.classList.add("squares")

    fragment.appendChild(newBox);
}
wrappe.appendChild(fragment);

//------------------------------------------------------------------
}

wrapper.appendChild(fragment1);


