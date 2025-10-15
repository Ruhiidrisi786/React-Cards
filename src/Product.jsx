import "./Product.css";
import Price from "./Price.jsx"

function Product({ idx}){
    let title = ["Logitech MX Master 3S", "Apple Pencil (2nd Gen)", "Zebronic", "Wireless Mouse"]
    let description = [["8,000 DPI", "5 Programmable buttons"], 
    ["intutive surface", "designed for iPad Pro"],  
    ["designed for iPad Pro", "intuitive surface"], 
    ["wireless", "optical orientation"]];
    let oldPirce = ["12,495", "11,987", "1,599", "599"];
    let newPrice = ["8,543", "9,199", "899", "299"];


    return (
        <div class="Product">
            <h3>{title[idx]}</h3>
            <p>{description[idx][0]}</p>
            <p>{description[idx][1]}</p>
            <Price oldPrice={oldPirce[idx]} newPrice={newPrice[idx]}/>
        </div>
    )
}

export default Product;