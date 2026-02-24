'use client';

import { useRef } from 'react';
import { Provider } from 'react-redux';
import { store } from './store';
import { hydrateCart } from './cartSlice';

export default function StoreProvider({
    children,
}: {
    children: React.ReactNode;
}) {
    const hydrated = useRef(false);

    if (!hydrated.current) {
        store.dispatch(hydrateCart());
        hydrated.current = true;
    }

    return <Provider store={store}>{children}</Provider>;
}
