/* function greet (name){
    console.log(`Hello ${name}`)
}
greet("Avinash") */

/* function makeTea(typeOfTea){
    return `Making ${typeOfTea}`;

}
let greet = makeTea("Green Tea");
console.log(greet);
 */
function orderTea(teaType){
    function comfirmOrder(){
        return `Order comfirmed for chai`;
    }
    return comfirmOrder();
}
let orderConformation = orderTea("chai");
console.log(orderConformation);
