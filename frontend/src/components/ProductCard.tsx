import { motion } from 'framer-motion';
import { ShoppingCart, Tag, ShoppingBag, Edit, Trash2 } from 'lucide-react';

interface Product {
    id: number;
    name: string;
    price: number;
    category: string;
}

interface ProductCardProps {
    product: Product;
    canEdit?: boolean;
    onEdit?: (product: Product) => void;
    onDelete?: (id: number) => void;
}

export const ProductCard = ({ product, canEdit, onEdit, onDelete }: ProductCardProps) => {
    return (
        <motion.div
            whileHover={{ translateY: -4 }}
            className="card"
            style={{ padding: '1.25rem', height: '100%', display: 'flex', flexDirection: 'column', position: 'relative' }}
        >
            <div style={{
                width: '100%',
                height: '180px',
                backgroundColor: '#f1f5f9',
                borderRadius: '0.5rem',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                marginBottom: '1rem'
            }}>
                <ShoppingBag size={48} color="#94a3b8" />
            </div>

            {canEdit && (
                <div style={{ position: 'absolute', top: '1.75rem', right: '1.75rem', display: 'flex', gap: '0.5rem' }}>
                    <button
                        onClick={() => onEdit?.(product)}
                        className="btn btn-secondary"
                        style={{ padding: '0.4rem', borderRadius: '0.4rem', backgroundColor: 'white' }}
                    >
                        <Edit size={16} />
                    </button>
                    <button
                        onClick={() => onDelete?.(product.id)}
                        className="btn btn-secondary"
                        style={{ padding: '0.4rem', borderRadius: '0.4rem', backgroundColor: 'white', color: 'var(--error)' }}
                    >
                        <Trash2 size={16} />
                    </button>
                </div>
            )}

            <div style={{ marginBottom: '1.5rem' }}>
                <span style={{
                    fontSize: '0.75rem',
                    textTransform: 'uppercase',
                    color: 'var(--primary)',
                    fontWeight: 700,
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.25rem',
                    marginBottom: '0.5rem'
                }}>
                    <Tag size={12} />
                    {product.category}
                </span>
                <h3 style={{ fontSize: '1.125rem', fontWeight: 700, color: 'var(--text-primary)', marginBottom: '0.5rem' }}>
                    {product.name}
                </h3>
            </div>

            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 'auto' }}>
                <span style={{ fontSize: '1.25rem', fontWeight: 800, color: 'var(--text-primary)' }}>
                    ${Number(product.price).toFixed(2)}
                </span>
                {!canEdit && (
                    <button className="btn btn-primary" style={{ padding: '0.5rem', borderRadius: '0.5rem', minWidth: '40px' }}>
                        <ShoppingCart size={20} />
                    </button>
                )}
            </div>
        </motion.div>
    );
};
