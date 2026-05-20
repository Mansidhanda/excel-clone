let  copyBtn=document.querySelector(".copy");
let  cutBtn=document.querySelector(".cut");
let  pasteBtn=document.querySelector(".paste");
let copyData=[]; 
copyBtn.addEventListener("click",(e)=>{
    CopyDataFun();
});
function CopyDataFun(){
    copyData=[];
    let [startRow,endRow,startCol,endCol]=getStartEndRowCol();
    for(let i=startRow;i<=endRow;i++){
        let copyRow=[];
        for(let j=startCol;j<=endCol;j++)
        {
            let cellProp={...sheetDB[i][j]};
            copyRow.push(cellProp);
        }
        copyData.push(copyRow);
    } 
defaultSelectedCellsUI();
}
cutBtn.addEventListener("click",(e)=>{
 CopyDataFun();
 let [startRow,endRow,startCol,endCol]=getStartEndRowCol();
 for(let i=startRow;i<=endRow;i++)
{
 for(let j=startCol;j<=endCol;j++)
 {
    let cell=document.querySelector(`.cell[rid="${i}"][cid="${j}"]`);
    let cellProp=sheetDB[i][j];
    cellProp.bold=false;
    cellProp.italic=false;
    cellProp.underline=false;
    cellProp.alignment= "left";
    cellProp.fontFamily= "monospace";
    cellProp.fontSize="14";
    cellProp.fontColor="#000000";
    cellProp.BGColor= "#f8f9fa"; 
    cellProp.value= "";
    cellProp.formula= "";
    cellProp.child=[];
    cell.click();
 }
}
})
pasteBtn.addEventListener("click",(e)=>{
    let TargetAddress=addressBar.value;
    let [rid,cid]=decodeRIDCIDFromAddress(TargetAddress);
    let [startRow,endRow,startCol,endCol]=getStartEndRowCol();
    let TargetStartRow=rid;
    let TargetEndRow=rid+(endRow-startRow);
    let TargetStartCol=cid;
    let TargetEndCol=cid+(endCol-startCol);
    for(let i=TargetStartRow,r=0;i<=TargetEndRow;i++,r++)
    {
        for(let j=TargetStartCol,c=0;j<=TargetEndCol;j++,c++)
        {
            let cell=document.querySelector(`.cell[rid="${i}"][cid="${j}"]`);
            if(!cell) continue;
           sheetDB[i][j]={...copyData[r][c]};
           sheetDB[i][j].child=[];
           cell.click();   
        } 
    }
    rangeStorage=[];
})