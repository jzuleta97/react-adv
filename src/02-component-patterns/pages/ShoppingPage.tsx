import { useState } from 'react';
import { ProductButtons, ProductCard, ProductImage, ProductTitle } from '../components';
import { onChangeArgs } from '../interfaces/interfaces';
import '../styles/custom.styles.css';
import { useShoppingCart } from '../hooks/useShoppingCart';

interface Product {
    id: string;
    title: string;
    img?: string;
}

const product = {
    id: '1',
    title: 'Coffee Mug - Card',
    img: './coffee-mug.png'
}

const product2 = {
    id: '2',
    title: 'Coffee Mug - Meme',
    img: './coffee-mug2.png'
}

const products: Product[] = [product, product2];


export const ShoppingPage = () => {
    const { shoppingCart, onProductCountChange } = useShoppingCart();

    return (
        <div >
            <h1>Shopping Store</h1>
            <pre>{JSON.stringify(shoppingCart, null, 2)}</pre>
            <hr />

            <div style={{
                display: 'flex',
                flexDirection: 'row',
                flexWrap: 'wrap'
            }}>
                {
                    products.map(product => (
                        <ProductCard
                            key={product.id}
                            product={product}
                            className='bg-dark text-white'
                            onChange={(event) => onProductCountChange(event)}
                            value={shoppingCart[product.id]?.count || 0}
                        >
                            <ProductImage className='custom-image' />
                            <ProductTitle title={'Hola Mundo'} className='text-white' />
                            <ProductButtons className='custom-buttons' style={{ display: 'flex', justifyContent: 'center' }} />
                        </ProductCard>
                    ))
                }
            </div>

            <div className='shopping-cart'>
                {
                    Object.entries(shoppingCart).map(([key, product]) => (
                        <ProductCard
                            key={key}
                            product={product}
                            className='bg-dark text-white'
                            style={{ width: '100px' }}
                            onChange={(event) => onProductCountChange(event)}
                            value={product.count}
                        >
                            <ProductImage className='custom-image' />
                            <ProductButtons className='custom-buttons' />
                        </ProductCard>
                    ))
                }
            </div>
        </div>
    )
}
