import React from 'react';
import { use } from 'react';
import Product from '../../Product/Product';

const Products = ({productsPromise}) => {

    const products = use(productsPromise)

    return (
        <div>
            <h2 className='text-4xl font-bold'>there are all products</h2>
            <div className='flex  gap-5 flex-wrap'>
                {products.map(product => <Product product={product} key={product.id}></Product>)}
            </div>
        </div>
    );
};

export default Products;