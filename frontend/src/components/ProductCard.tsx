import { motion } from 'framer-motion';
import { ShoppingCart, Tag } from 'lucide-react';

interface Product {
    id: number;
    name: string;
    price: number;
    category: string;
}

export const ProductCard = ({ product }: { product: Product }) => {
    return (
        <motion.div
            whileHover={{ translateY: -5 }}
            className="glass-card"
            style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1rem' }}
        >
            <div style={{
                width: '100%',
                height: '160px',
                background: 'rgba(255,255,255,0.03)',
                borderRadius: '0.5rem',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
            }}>
                < ShoppingBag size={48} style={{ opacity: 0.2 }} />
            </div>

            <div>
                <span style={{
                    fontSize: '0.75rem',
                    textTransform: 'uppercase',
                    color: 'var(--accent)',
                    fontWeight: 700,
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.25rem',
                    marginBottom: '0.25rem'
                }}>
                    <Tag size={12} />
                    {product.category}
                </span>
                <h3 style={{ fontSize: '1.25rem', fontWeight: 700 }}>{product.name}</h3>
            </div>

            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 'auto' }}>
                <span style={{ fontSize: '1.5rem', fontWeight: 800, color: 'white' }}>
                    ${product.price}
                </span>
                <button className="btn-primary" style={{ padding: '0.5rem', borderRadius: '0.5rem' }}>
                    <ShoppingCart size={20} />
                </button>
            </div>
        </motion.div>
    );
};

import { ShoppingBag } from 'lucide-react';
