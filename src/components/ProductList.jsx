import React from 'react'
import { Card, Button, Badge } from 'react-bootstrap'
import { useState } from 'react'
import { useNavigate } from 'react-router'
function ProductList() {
    const [cartItems, setcartItems] = useState([])
    const navigate = useNavigate()
    const products = [
        {
            sku: "ipd",
            img: "https://m.media-amazon.com/images/I/61uA2UVnYWL.jpg",
            name: "Super ipad",
            price: 549.99
        },
        {
            sku: "mbp",
            img: "https://images.macrumors.com/t/Zz4eBZaiI6u8CD8ub4ZwXnzald8=/1600x900/smart/article-new/2024/10/M4-MacBook-Pro-Thumb-2.jpg",
            name: "MacBook Pro",
            price: 1399.99
        }, {
            sku: "atv",
            img: "https://platform.vox.com/wp-content/uploads/sites/2/chorus/uploads/chorus_asset/file/15788996/gifts-for-boomer-apple-tv.0.1486943161.jpg?quality=90&strip=all&crop=0,5.5555555555556,100,88.888888888889",

            name: "Apple TV",
            price: 109.50
        },

    ]
    const addTocartHandler = (item) => {
        setcartItems([...cartItems, item])
       
    }
    console.log("cartItem", cartItems)
    const handleViewCartHandler = () => {
        navigate('/cart', { state: { cartItems: cartItems } })
    }
    return (
        <div className='productWrapper'>
            <Button className='float-end' variant='primary' onClick={handleViewCartHandler}>View Cart <Badge bg="danger">{cartItems.length}</Badge></Button>
            <div className='row'>
                {
                    products.map((item, index) => {
                        return (
                            <div className="col-lg-3">
                                <Card className='shadow-lg p-3 mb-5 bg-body rounded' key={index} >
                                    <Card.Img variant="top" src={item.img} style={{ height: '180px', objectFit: 'cover' }} />
                                    <Card.Body>
                                        <Card.Title>{item.name}</Card.Title>
                                        <Card.Text>
                                            Price: ${item.price}
                                        </Card.Text>
                                        <Button variant="primary" onClick={() => addTocartHandler(item)}>Add to Cart</Button>
                                    </Card.Body>

                                </Card>

                            </div>
                        )
                    })
                }

            </div>
        </div>
    )
}

export default ProductList