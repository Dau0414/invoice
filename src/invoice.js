import initialRender from "./initialRender";
import listener from "./listener";
import observer from "./observer";

class invoice{
    init(){
        console.log("Invoice Start");
        observer();
        initialRender();
        listener();
    }
}
export default invoice;