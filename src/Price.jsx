function Price({oldPrice, newPrice}){
    let styles = {
        backgroundColor : "#ffd145",
        borderRadius : "0 0 20px 20px",
        height : "30px",
        display  : "flex",
        alignItems : "center",
        justifyContent : "center",
        
        
    }
    let line = {
        textDecoration : "line-through"
    }

    return (
        <>
        <div style={styles}>
            <span style={line}>{oldPrice}</span>
            &nbsp; &nbsp;
            <span style={{fontWeight : "bold"}} >{newPrice}</span>
        </div>
        </>
    )
}

export default Price;