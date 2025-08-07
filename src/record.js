import Swal from "sweetalert2";
import { createRecordForm, recodrRowTemplate, recordGroup, recordNetTotal, recordTax, recordTotal } from "./selectors";
import { products } from "./state";
import { v4 as uuidv4 } from 'uuid';


export const createRecordFormHandler=(event)=>{
    event.preventDefault();
    // console.log("U submit");
    const formData=new FormData(createRecordForm);
    // console.log(formData.get("product-select"));
    // console.log(formData.get("qunatity"));
   const currentProduct= products.find(({id})=>id==formData.get("product-select"));
   const isExitedRecord=document.querySelector(`[product-id='${currentProduct.id}']`);

   if(isExitedRecord===null){
    //add new record
    recordGroup.append(createRecordRow(currentProduct,formData.get("qunatity")))

   }else{
    Swal.fire({
        title: `Are you sure to add quantity to ${currentProduct.name}?`,
        text: "",
        icon: "question",
        showCancelButton: true,
        confirmButtonColor: "#3085d6",
        cancelButtonColor: "#d33",
        confirmButtonText: "Yes add it!",
     buttonsStyling:false,
        customClass: {
            actions:'space-x-4 justify-center',
            confirmButton: 'bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded',
            cancelButton: 'bg-red-500 hover:bg-red-700 text-white font-bold py-2 px-4 rounded'
          },
          
      }).then((result) => {
        if (result.isConfirmed) {
            updateRecordQuantity(isExitedRecord.getAttribute("row-id"),parseInt(formData.get("qunatity")));
        }
      })
   }
   createRecordForm.reset();
    
};
export const createRecordRow=({id,name,price},quantity)=>{
    const recordRow=recodrRowTemplate.content.cloneNode(true);
    const recordProductName=recordRow.querySelector(".record-product-name");
    const recordProductPrice=recordRow.querySelector(".record-product-price");
    const recordQuantity=recordRow.querySelector(".record-quantity");
    const recordCost=recordRow.querySelector(".record-cost");

    const currentRecordRow=recordRow.querySelector(".record-row");
    currentRecordRow.setAttribute("product-id",id);
    currentRecordRow.setAttribute("row-id",uuidv4());

    recordProductName.innerText=name;
    recordProductPrice.innerText=price;
    recordQuantity.innerText=quantity;
    recordCost.innerText=price*quantity;

    return recordRow;
}
export const calculateTax=(amount,percentage=5)=>
    (amount/100)*percentage;
export const calculateRecordCostTotal=()=>{
    let total=0;
    recordGroup.querySelectorAll(".record-cost").forEach((el)=>(total+=parseFloat(el.innerText)))
    return total;
}
export const removeRecord=(rowId)=>{
    Swal.fire({
        title: "Are you sure?",
        text: "You won't be able to revert this!",
        icon: "warning",
        showCancelButton: true,
        confirmButtonColor: "#3085d6",
        cancelButtonColor: "#d33",
        confirmButtonText: "Yes, delete it!",

        buttonsStyling: false,
        customClass: {
          actions: 'space-x-4 justify-center', // 👈 adds spacing between buttons
          confirmButton: 'bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded',
          cancelButton: 'bg-gray-300 hover:bg-gray-400 text-black font-medium py-2 px-4 rounded'
        }

      }).then((result) => {
        if (result.isConfirmed) {
            // recordGroup.querySelector(`${rowId}`).remove();
            const currentRecordRow=document.querySelector(`[row-id='${rowId}']`).remove();
            // console.log(currentRecordRow);
            
         Swal.fire({
            title: "Deleted!",
            text: "Your file has been deleted.",
            icon: "success",
            confirmButtonText: "OK", // optional
            buttonsStyling: false,
            customClass: {
              confirmButton: 'bg-green-600 hover:bg-green-700 text-white font-bold py-2 px-4 rounded'
            }
          });
        }
      })
}


export const updateRecordQuantity=(rowId,newQuantity)=>{
    const currentRecordRow=document.querySelector(`[row-id='${rowId}']`);
    const recordProductName=currentRecordRow.querySelector(".record-product-name");
    const recordProductPrice=currentRecordRow.querySelector(".record-product-price");
    const recordQuantity=currentRecordRow.querySelector(".record-quantity");
    const recordCost=currentRecordRow.querySelector(".record-cost");
    if(newQuantity>0 || recordQuantity.innerText>1){
        recordQuantity.innerText=parseInt(recordQuantity.innerText)+newQuantity;
    recordCost.innerText=recordQuantity.innerText*recordProductPrice.innerText;
    }
}
export const recordGroupHandler=(event)=>{
   if( event.target.classList.contains("record-remove")){
    const currentRecordRow=event.target.closest(".record-row");
    const rowId=currentRecordRow.getAttribute("row-id")
    
    removeRecord(rowId);
   }else if(event.target.classList.contains("quantity-add")){
        // console.log("U add");
    const currentRecordRow=event.target.closest(".record-row");
    updateRecordQuantity(currentRecordRow.getAttribute("row-id"),1);
   }else if(event.target.classList.contains("quantity-sub")){
    // console.log("U add");
const currentRecordRow=event.target.closest(".record-row");
updateRecordQuantity(currentRecordRow.getAttribute("row-id"),-1);
}

}

export const recordGroupObserver=()=>{
    const observerOptions={
        childList:true,
        subtree:true,
    };
    const updateTotal=()=>{
        const total=calculateRecordCostTotal();
    const tax=calculateTax(total);
   recordTotal.innerText=total;
   recordTax.innerText=tax;
   recordNetTotal.innerText=total+tax;

    }
    const observer=new MutationObserver(updateTotal);
    observer.observe(recordGroup,observerOptions)
}