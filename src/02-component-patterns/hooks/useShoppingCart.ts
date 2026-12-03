import { useState } from 'react';
import { onChangeArgs, ProductInCart } from '../interfaces/interfaces';

export const useShoppingCart = () => {
	const [shoppingCart, setShoppingCart] = useState<Record<string, ProductInCart>>({});

	const onProductCountChange = ({ product, count }: onChangeArgs) => {
		setShoppingCart((oldShoppingCart) => {
			const currentProduct = oldShoppingCart[product.id];
			const currentCount = currentProduct ? currentProduct.count : 0;
			const newCount = Math.max(currentCount + count, 0);

			if (newCount === 0) {
				const { [product.id]: _, ...rest } = oldShoppingCart;
				return rest;
			}

			return {
				...oldShoppingCart,
				[product.id]: {
					...product,
					count: newCount
				}
			};
		});
	};

	return {
		shoppingCart,
		onProductCountChange
	};
};
