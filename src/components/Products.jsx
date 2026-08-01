import'./Products.css'
import Card from'./Card'
import ProductDetail from'./ProductDetail'
function Products(Props){
return(
    <Card>
<ProductDetail 
title={Props.prname[0].title}
date={Props.prname[0].date}
></ProductDetail>

<ProductDetail 
title={Props.prname[1].title}
date={Props.prname[1].date}
></ProductDetail>


<ProductDetail 
title={Props.prname[2].title}
date={Props.prname[2].date}
></ProductDetail>



<ProductDetail 
title={Props.prname[3].title}
date={Props.prname[3].date}
></ProductDetail>

    </Card>
);
}
export default Products;