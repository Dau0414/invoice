import { checkoutHandler, closeSidebarBtnHandler, mangaeInventoryBtnHandler } from "./handlers";
import { addNewProductBtnHandler } from "./inventory";
import { createRecordFormHandler, recordGroupHandler } from "./record";
import { addNewProductBtn, checkOut, closeSidebarBtn, createRecordForm, mangaeInventoryBtn, recordGroup } from "./selectors";

const listener=()=>{
        mangaeInventoryBtn.addEventListener("click",mangaeInventoryBtnHandler);
        closeSidebarBtn.addEventListener("click",closeSidebarBtnHandler);
        addNewProductBtn.addEventListener("click",addNewProductBtnHandler);
        createRecordForm.addEventListener("submit",createRecordFormHandler);
        recordGroup.addEventListener("click",recordGroupHandler);
        checkOut.addEventListener("click",checkoutHandler)
    };  

export default listener;