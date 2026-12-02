import { ProductButtons, ProductCard, ProductImage, ProductTitle } from '../components';
import '../styles/custom.styles.css';

const product = {
    id: '1',
    title: 'Coffee Mug - Card',
    img: './coffee-mug.png'
}



export const ShoppingPage = () => {
    return (
        <div >
            <h1>Shopping Store</h1>
            <hr />

            <div style={{
                display: 'flex',
                flexDirection: 'row',
                flexWrap: 'wrap'
            }}>

                <ProductCard product={product} className='bg-dark text-white' style={{ backgroundColor: 'red' }}>
                    <ProductCard.Image className='custom-image' />
                    <ProductCard.Title title={'Hola Mundo'} className='text-white' />
                    <ProductCard.Buttons className='custom-buttons' />
                </ProductCard>

                <ProductCard product={product} className='bg-dark text-white'>
                    <ProductImage className='custom-image' />
                    <ProductTitle title={'Hola Mundo'} className='text-white' />
                    <ProductButtons className='custom-buttons' style={{display: 'flex', justifyContent: 'center'}} />
                </ProductCard>
            </div>
        </div>
    )
}
