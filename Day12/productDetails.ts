/* 1. Create an object named productDetails using a TypeScript object type.
2. Define the following properties with their respective types:
• productID as number
• productName as string
• isAvailable as an optional boolean property.
4. Initialize the object with a product ID, product name, and availability status.
5. Update the product name after object creation.
6. Delete the optional isAvailable property from the object.
7. Display the updated product name using the object property. */

let productDetails : {
    productID:number,
    productName:string,
    isAvailable?:boolean
}
={
    productID:7,
    productName:"Adidas Bat",
    isAvailable:true
}

productDetails.productName="Adidas shoe";
delete productDetails.isAvailable;

//print product details
console.log(productDetails.productName);

