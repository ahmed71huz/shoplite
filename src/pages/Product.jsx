import{ useParams, Link } from "react-router-dom"
import { useEffect, useState } from "react";
function Product(){
    const [product, setProduct] = useState(null);
    const [error, setError] = useState(false)
    const { id } = useParams();

    useEffect(() => {
        async function load(){
            try {
            const res = await fetch("https://dummyjson.com/products/" + id)
            const data = await res.json()
                if(!res.ok){
                    throw new Error("could not fetch ")
                }
                setProduct(data)

            }catch(error){
                setError(true)
            }
        }
        load()
    }, [id])
    if(error) return <p>Could not load the product</p>
    if (!product) return <p>Loading ...</p>

    return <>
    <Link to="/">Back</Link>
    <h1>{product.title}</h1>
    <img src={product.thumbnail} alt={product.title}  />
    <h4>{product.price} $</h4>
    <p >{product.description} </p>
    </>
}
export default Product