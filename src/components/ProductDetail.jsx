import Card from './Card';
import'./ProductDetail.css'
import ProductDate from'./ProductDate'

function ProductDetail(Props){
    function clickhandler(){
        console.log("button clicked ");
    }
    return(
<Card>
<ProductDate date={Props.date}/>
<div>
<h2 >
    {Props.title}
</h2>
<button onClick={clickhandler}>add to cart</button>
</div>
</Card>    
    );

}
export default ProductDetail;
