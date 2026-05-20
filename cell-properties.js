let collectedChartDB=[];
let chartDB=[];
let collectedSheetDB = [];
let sheetDB = [];
{
  let addSheetBtn = document.querySelector(".sheet-add-icon");
   addSheetBtn.click();
   
}
let AllCells=document.querySelectorAll(".cell");
let bold = document.querySelector(".bold");
let italic = document.querySelector(".italic");
let underline = document.querySelector(".underline");
let fontSize = document.querySelector(".font-size-prop");
let fontFamily = document.querySelector(".font-family-prop");
let fontColor = document.querySelector(".font-color-prop");
let BGColor = document.querySelector(".background-color-prop");
let alignment = document.querySelectorAll(".alignment");
let leftAlign = alignment[0];
let centerAlign = alignment[1];
let rightAlign = alignment[2];

let activeColorprop = "#d1d8e0";
let inactiveColorprop = "#ecf0f1";

bold.addEventListener("click", (e) => {
  let address = addressBar.value;
  let addressRange=address.split(":");
  
  if(addressRange.length===2)
  {
    let [startRow,endRow,startCol,endCol]=getStartEndRowCol();

    for(let i=startRow;i<=endRow;i++)
    {
      for(let j=startCol;j<=endCol;j++)
      {
        let cell=document.querySelector(`.cell[rid="${i}"][cid="${j}"]`);
        let cellProp=sheetDB[i][j];
        cellProp.bold = !cellProp.bold; 
        cell.style.fontWeight = cellProp.bold ? "bold" : "normal"; 
        bold.style.backgroundColor = cellProp.bold
        ? activeColorprop
        : inactiveColorprop;

      }
    }
  }

  else
  {
    let [cell, cellProp] = activecell(address);
    cellProp.bold = !cellProp.bold; 
    cell.style.fontWeight = cellProp.bold ? "bold" : "normal"; 
    bold.style.backgroundColor = cellProp.bold
      ? activeColorprop
      : inactiveColorprop;
  }
 
});


italic.addEventListener("click", (e) => {
  let address = addressBar.value;
  let addressRange=address.split(":");
 
  if(addressRange.length===2)
  {
    let [startRow,endRow,startCol,endCol]=getStartEndRowCol();

    for(let i=startRow;i<=endRow;i++)
    {
      for(let j=startCol;j<=endCol;j++)
      {
        let cell=document.querySelector(`.cell[rid="${i}"][cid="${j}"]`);
        let cellProp=sheetDB[i][j];
        cellProp.italic = !cellProp.italic; 
        cell.style.fontStyle = cellProp.italic ? "italic" : "normal"; 
        italic.style.backgroundColor = cellProp.italic
        ? activeColorprop
        : inactiveColorprop;

      }
    }
  }

  else
  {
    let [cell, cellProp] = activecell(address);
    cellProp.italic = !cellProp.italic; 
    cell.style.fontStyle = cellProp.italic ? "italic" : "normal"; 
    italic.style.backgroundColor = cellProp.italic
      ? activeColorprop
      : inactiveColorprop;
  }
});


underline.addEventListener("click", (e) => {
  let address = addressBar.value;
  let addressRange=address.split(":");
  if(addressRange.length===2)
  {
    let [startRow,endRow,startCol,endCol]=getStartEndRowCol();

    for(let i=startRow;i<=endRow;i++)
    {
      for(let j=startCol;j<=endCol;j++)
      {
        let cell=document.querySelector(`.cell[rid="${i}"][cid="${j}"]`);
        let cellProp=sheetDB[i][j];
        cellProp.underline = !cellProp.underline;
        cell.style.textDecoration = cellProp.underline ? "underline" : "none";
        underline.style.backgroundColor = cellProp.underline
        ? activeColorprop
        : inactiveColorprop;

      }
    }
  }

  else
  {
    let [cell, cellProp] = activecell(address);
    cellProp.underline = !cellProp.underline; 
    cell.style.textDecoration = cellProp.underline ? "underline" : "none"; 
    underline.style.backgroundColor = cellProp.underline
      ? activeColorprop
      : inactiveColorprop;
  }
});


fontSize.addEventListener("change", (e) => {

  let address = addressBar.value;
  let addressRange=address.split(":");
  if(addressRange.length===2)
  {
    let [startRow,endRow,startCol,endCol]=getStartEndRowCol();

    for(let i=startRow;i<=endRow;i++)
    {
      for(let j=startCol;j<=endCol;j++)
      {
        let cell=document.querySelector(`.cell[rid="${i}"][cid="${j}"]`);
        let cellProp=sheetDB[i][j];
        cellProp.fontSize = fontSize.value; 
        cell.style.fontSize = cellProp.fontSize + "px"; 

      }
    }
  }
  else{
    let [cell, cellProp] = activecell(address);
    cellProp.fontSize = fontSize.value;
    cell.style.fontSize = cellProp.fontSize + "px";
    fontSize.value = cellProp.fontSize;
  }

});



fontFamily.addEventListener("change", (e) => {
  let address = addressBar.value;
  let addressRange=address.split(":");
 
  if(addressRange.length===2)
  {
    let [startRow,endRow,startCol,endCol]=getStartEndRowCol();

    for(let i=startRow;i<=endRow;i++)
    {
      for(let j=startCol;j<=endCol;j++)
      {
        let cell=document.querySelector(`.cell[rid="${i}"][cid="${j}"]`);
        let cellProp=sheetDB[i][j];
        cellProp.fontFamily =fontFamily.value; 
        cell.style.fontFamily = cellProp.fontFamily;
      }
    }
  }
  else{
    let [cell, cellProp] = activecell(address);
    cellProp.fontFamily = fontFamily.value;
    cell.style.fontFamily = cellProp.fontFamily;
    fontFamily.value = cellProp.fontFamily;
  }
});

fontColor.addEventListener("change", (e) => {
  let address = addressBar.value;
  let addressRange=address.split(":");
 
  if(addressRange.length===2)
  {
    let [startRow,endRow,startCol,endCol]=getStartEndRowCol();

    for(let i=startRow;i<=endRow;i++)
    {
      for(let j=startCol;j<=endCol;j++)
      {
        let cell=document.querySelector(`.cell[rid="${i}"][cid="${j}"]`);
        let cellProp=sheetDB[i][j];
        cellProp.fontColor =fontColor.value; 
        cell.style.fontColor = cellProp.fontColor;
        cell.click();

      }
    }
    defaultSelectedCellsUI();
    rangeStorage=[];
  }
  else{
    let [cell, cellProp] = activecell(address);
    cellProp.fontColor = fontColor.value;
    cell.style.fontColor = cellProp.fontColor;
    fontColor.value = cellProp.fontColor;
  }
});


BGColor.addEventListener("change", (e) => {
  let address = addressBar.value;
  let addressRange=address.split(":");
 
  if(addressRange.length===2)
  {
    let [startRow,endRow,startCol,endCol]=getStartEndRowCol();

    for(let i=startRow;i<=endRow;i++)
    {
      for(let j=startCol;j<=endCol;j++)
      {
        let cell=document.querySelector(`.cell[rid="${i}"][cid="${j}"]`);
        let cellProp=sheetDB[i][j];
        cellProp.BGColor =BGColor.value; 
        cell.style.BGColor = cellProp.BGColor; 
        cell.click();

      }
    }
    defaultSelectedCellsUI();
    rangeStorage=[];
  }
  else{
    let [cell, cellProp] = activecell(address);
    cellProp.BGColor = BGColor.value;
    cell.style.BGColor = cellProp.BGColor;
    BGColor.value = cellProp.BGColor;
    cell.click();
  }
});


alignment.forEach((alignElem) => {
  alignElem.addEventListener("click", (e) => {

    let address = addressBar.value;
    let addressRange=address.split(":");
    let alignValue=e.target.classList[0];

    if(addressRange.length===2)
    {
      let [startRow,endRow,startCol,endCol]=getStartEndRowCol();
      for(let i=startRow;i<=endRow;i++)
    {
      for(let j=startCol;j<=endCol;j++)
      {
        let cell=document.querySelector(`.cell[rid="${i}"][cid="${j}"]`);
        
        let cellProp=sheetDB[i][j];
        cellProp.alignment=alignValue;
        cell.style.textAlign=cellProp.alignment;

      }
    }  
    }

    else{
      let [cell, cellProp] = activecell(address);
     
      cellProp.alignment = alignValue; 
      cell.style.textAlign = cellProp.alignment;
    }

    switch (alignValue) {
      case "left":
        leftAlign.style.backgroundColor = activeColorprop;
        centerAlign.style.backgroundColor = inactiveColorprop;
        rightAlign.style.backgroundColor = inactiveColorprop;
        break;
      case "center":
        leftAlign.style.backgroundColor = inactiveColorprop;
        centerAlign.style.backgroundColor = activeColorprop;
        rightAlign.style.backgroundColor = inactiveColorprop;
        break;
      case "right":
        leftAlign.style.backgroundColor = inactiveColorprop;
        centerAlign.style.backgroundColor = inactiveColorprop;
        rightAlign.style.backgroundColor = activeColorprop;
        break;
    }

  });
});


for(let i=0;i<AllCells.length;i++)
{
    AddListenerToAttachCellProperties(AllCells[i]);
}


function AddListenerToAttachCellProperties(cell){
  cell.addEventListener("click",(e)=>{
   let address=addressBar.value;
  
   let [rid,cid]= decodeRIDCIDFromAddress(address);
   let cellProp=sheetDB[rid][cid];
 
        cell.style.fontWeight = cellProp.bold ? "bold" : "normal";
        cell.style.fontStyle = cellProp.italic ? "italic" : "normal";
        cell.style.textDecoration = cellProp.underline ? "underline" : "none";
        cell.style.fontSize = cellProp.fontSize + "px";
        cell.style.fontFamily = cellProp.fontFamily;
        cell.style.color = cellProp.fontColor;
        cell.style.backgroundColor = cellProp.BGColor;
        cell.style.textAlign = cellProp.alignment;
        cell.innerText=cellProp.value;
        
       
        bold.style.backgroundColor = cellProp.bold ? activeColorprop : inactiveColorprop;
        fontSize.value = cellProp.fontSize;
        fontFamily.value = cellProp.fontFamily;
        formulaBar.value=cellProp.formula===""?cellProp.value:cellProp.formula;
        italic.style.backgroundColor = cellProp.italic ? activeColorprop : inactiveColorprop;       
        underline.style.backgroundColor = cellProp.underline ? activeColorprop : inactiveColorprop;
        fontColor.value = cellProp.fontColor;
        BGColor.value = cellProp.BGColor;
        switch (cellProp.alignment) {
            case "left":
              leftAlign.style.backgroundColor = activeColorprop;
              centerAlign.style.backgroundColor = inactiveColorprop;
              rightAlign.style.backgroundColor = inactiveColorprop;
              break;
            case "center":
              leftAlign.style.backgroundColor = inactiveColorprop;
              centerAlign.style.backgroundColor = activeColorprop;
              rightAlign.style.backgroundColor = inactiveColorprop;
              break;
            case "right":
              leftAlign.style.backgroundColor = inactiveColorprop;
              centerAlign.style.backgroundColor = inactiveColorprop;
              rightAlign.style.backgroundColor = activeColorprop;
              break;
          }
        
    })


}


function activecell(address) {
  let [rid, cid] = decodeRIDCIDFromAddress(address);
  
  let cell = document.querySelector(`.cell[rid="${rid}"][cid="${cid}"]`);
  let cellProp = sheetDB[rid][cid];
  return [cell, cellProp];
}

function decodeRIDCIDFromAddress(address) {
 
  let decodedAddress=address.split(":");
  if(decodedAddress.length===2)
  {
    let rid=Number(decodedAddress[1].slice(1))-1;
    let cid = Number(decodedAddress[1].charCodeAt(0)) - 65;
    return [rid,cid];
  }

  let rid = Number(address.slice(1)) - 1;
  let cid = Number(address.charCodeAt(0)) - 65;
  return [rid, cid];
}

addressBar.addEventListener("keydown",(e)=>{

  if(e.key=="Enter")
  {
    if(addressBar.value)
    {
      let address=addressBar.value;

      if(isValidAddress(address))
      {
        PreviousAddress=address;
      
        defaultSelectedCellsUI();
        rangeStorage=[];
        decodedAddress=address.split(":");
        for(let i=0;i<decodedAddress.length;i++)
        {
          let [rid,cid]=decodeRIDCIDFromAddress(decodedAddress[i]);
         
          rangeStorage.push([rid,cid]);
        }
      
        SelectedCellsUI();
      }
      else{
      
        addressBar.value=PreviousAddress;
      }

    }
    else{
     
      addressBar.value=PreviousAddress;
    }
  }
})

function isValidAddress(address)
{
  let decodedAddress=address.split(":");
  
  for(let i=0;i<decodedAddress.length && decodedAddress.length<=2;i++)
  {
     let [rid,cid]=decodeRIDCIDFromAddress(decodedAddress[i]);

     if(!(rid>=0 && rid<=rows && cid<=columns && cid>=0))
     {
       return false;
     }


  }
  return true;
}