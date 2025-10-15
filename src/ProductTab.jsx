import Product from "./Product.jsx"

function ProductTab(){
    let styles = {
        display: "flex",
        justifyContent: "center",
        alignItem: "center",
        flexWrap: "wrap",
        padding: "20px",

    }
    return (
        <div style={styles}>
            <Product idx={0}/>
            <Product idx={3}/>
            <Product idx={1}/>
            <Product idx={2}/>
        </div>
    )
}

export default ProductTab;