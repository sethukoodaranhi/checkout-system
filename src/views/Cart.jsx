import React from 'react'
import { useLocation } from 'react-router'
import { Table, Button } from 'react-bootstrap'
import { useNavigate } from 'react-router'
function Cart() {
    const { state } = useLocation()
    console.log("cartItemsssd", state)
    const navigate = useNavigate()
    const pricingRules = {
        "atv": {
            "sku": "atv",
            "count": 3,
            "offerPrice": 2
        },
        "ipd": {
            "sku": "ipd",
            "count": 4,
            "offerPrice": 499.99
        }
    }
    const calculateTotal = () => {
        let total = 0
        const itemCount = {}
        state?.cartItems?.forEach((item) => {
            if (itemCount[item.sku]) {
                itemCount[item.sku] += 1
            } else {
                itemCount[item.sku] = 1
            }
        })
        console.log("itemCount", itemCount)
        for (const sku in itemCount) {
            const count = itemCount[sku]
            const product = state?.cartItems?.find(item => item.sku === sku)
            if (pricingRules[sku]) {
                const rule = pricingRules[sku]
                if (sku === 'atv' && count >= rule.count) {
                    const offerSets = Math.floor(count / rule.count)
                    const remainder = count % rule.count
                    total += (offerSets * rule.offerPrice * product.price) + (remainder * product.price)
                } else if (sku === 'ipd' && count >= rule.count) {
                    total += count * rule.offerPrice
                } else {
                    total += count * product.price
                }
            } else {
                total += count * product.price
            }
        }
        return total.toFixed(2)

    }
    console.log("total", calculateTotal())
    return (
        <div>
            <Button className='float-end' onClick={() => navigate("/")}>Back To Products</Button>
            <h2 className='text-start mb-3'>Cart</h2>
            {
                state.cartItems.length === 0 ?
                    <>
                        <div className="cartEmptyContainer text-center d-flex flex-column justify-content-center align-items-center" style={{ height: '80vh' }}>
                            <h5>Cart Is empty 🛒</h5>
                            <p> Add items to your cart to see them here.</p>
                        </div>

                    </>
                    :
                    <Table striped>
                        <thead>
                            <tr>
                                <th>#</th>
                                <th>Sku</th>
                                <th>Name</th>
                                <th>Price</th>
                            </tr>
                        </thead>
                        <tbody>
                            {
                                state?.cartItems?.map((item, index) => {
                                    return (
                                        <tr key={index}>
                                            <td>{index + 1}</td>
                                            <td>{item.sku}</td>
                                            <td>{item.name}</td>
                                            <td>${item.price}</td>
                                        </tr>
                                    )
                                })
                            }

                            <tr>
                                <td colSpan={3} className='text-end'><strong>Total</strong></td>
                                <td><strong>${calculateTotal()}</strong></td>
                            </tr>

                        </tbody>
                    </Table>

            }

        </div>
    )
}

export default Cart