import './App.css'
// import Item from './components/Item'
// import ItemDate from './components/ItemDate'
import Products from './components/Products'
function App() {
  // const [count, setCount] = useState(0)
const products=[
{id:'p1'
  , title:'nirma',
 date:new Date(2021,4,5),
 amount:30,
},
{id:'p2',
title:'surf excel',
date:new Date(2022,11,4),
amount:23

},{
  id:'p3',
  title:'tide',
  date:new Date(2023,5,6),
  amount:530

},{
  id:'p4',
  title:'maggi',
  date:new Date(2021,4,5),
  amount:233

}]
  return (
    <div>
{/* <Item name="rahul aha"></Item>
<ItemDate></ItemDate> */}
<Products prname={products}></Products>

    </div>
  )
}

export default App
