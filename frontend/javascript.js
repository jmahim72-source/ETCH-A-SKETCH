
const title = document.createElement("div");
title.classList.add("title");
title.textContent = "ETCH-A-SKETCH";
document.body.append(title);


//--------------------------------------------------------------


let sizeOfGrid = 16;
const button = document.createElement("button");
button.textContent = "RESET GRID";
document.body.append(button);
button.addEventListener("click", () => {
  size = parseInt(prompt("enter the size  of grid: "));


  createGrid(size);
});

const wrapper = document.createElement("div");
wrapper.classList.add("wrapper");
document.body.append(wrapper);
const fragment1 = document.createDocumentFragment();

function getRandomColor() {
  const letters = '0123456789ABCDEF';
  let color = '#';
  for (let i = 0; i < 6; i++) {
    color += letters[Math.floor(Math.random() * 16)];
  }
  return color;
}



function createGrid(size) {
    
    wrapper.replaceChildren();
  for (let i = 1; i <= size; i++) {
    //--------------------------------------------------------------
    const wrappe = document.createElement("div");
    wrappe.id = "wrapper";
    wrapper.appendChild(wrappe);
    const fragment = document.createDocumentFragment();

    for (let j = 1; j <= size; j++) {
      let newBox = document.createElement("div");
      newBox.classList.add("squares");
      newBox.addEventListener("mouseenter", () => {
        newBox.style.backgroundColor = getRandomColor();
        let currentOpacit=parseFloat(newBox.style.opacity) || 0;
        if(currentOpacit<1) newBox.style.opacity=(currentOpacit+0.1).toString();
      });

      fragment.appendChild(newBox);
    }
    wrappe.appendChild(fragment);

    //------------------------------------------------------------------
  }

  wrapper.appendChild(fragment1);
}
