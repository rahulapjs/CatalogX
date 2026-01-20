import { useEffect, useState } from 'react';
import { productService, authService } from '../services';
import { ProductCard } from '../components/ProductCard';
import { Navbar } from '../components/Navbar';
import { ProductModal } from '../components/ProductModal';
import { Search, Loader2, Plus } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export const LandingPage = () => {
    const [products, setProducts] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const [search, setSearch] = useState('');
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingProduct, setEditingProduct] = useState<any>(null);

    const user = authService.getCurrentUser();

    const fetchProducts = async () => {
        setLoading(true);
        try {
            const data = await productService.getAll();
            setProducts(data);
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchProducts();
    }, []);

    const handleCreate = async (data: any) => {
        await productService.create(data);
        fetchProducts();
    };

    const handleUpdate = async (data: any) => {
        if (editingProduct) {
            await productService.update(editingProduct.id, data);
            fetchProducts();
        }
    };

    const handleDelete = async (id: number) => {
        if (window.confirm('Are you sure you want to delete this product?')) {
            try {
                await productService.delete(id);
                fetchProducts();
            } catch (err) {
                console.error(err);
            }
        }
    };

    const filteredProducts = products.filter(p =>
        p.name.toLowerCase().includes(search.toLowerCase()) ||
        p.category.toLowerCase().includes(search.toLowerCase())
    );

    return (
        <div>
            <Navbar />
            <main className="container" style={{ paddingTop: '3rem', paddingBottom: '4rem' }}>
                <header style={{ marginBottom: '4rem', textAlign: 'center' }}>
                    <motion.h1
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        style={{ fontSize: 'clamp(2.5rem, 8vw, 4rem)', fontWeight: 900, color: 'var(--text-primary)', marginBottom: '1.5rem', lineHeight: 1.1 }}
                    >
                        Smart Shopping. <span style={{ color: 'var(--primary)' }}>Simplified.</span>
                    </motion.h1>
                    <motion.p
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 }}
                        style={{ color: 'var(--text-secondary)', fontSize: '1.25rem', maxWidth: '650px', margin: '0 auto 2.5rem' }}
                    >
                        Discover a curated selection of premium products with our clean and modern catalog platform.
                    </motion.p>

                    <div style={{ display: 'flex', gap: '1rem', maxWidth: '800px', margin: '0 auto', alignItems: 'center', flexWrap: 'wrap' }}>
                        <div style={{ flex: 1, minWidth: '280px', position: 'relative' }}>
                            <Search style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-secondary)' }} />
                            <input
                                type="text"
                                placeholder="Search products..."
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                                style={{ paddingLeft: '3rem', height: '56px', fontSize: '1rem', borderRadius: '1rem', boxShadow: 'var(--shadow-md)' }}
                            />
                        </div>
                        {user && (
                            <button
                                onClick={() => { setEditingProduct(null); setIsModalOpen(true); }}
                                className="btn btn-primary"
                                style={{ height: '56px', borderRadius: '1rem', padding: '0 1.5rem', fontSize: '1rem' }}
                            >
                                <Plus size={20} /> Add Product
                            </button>
                        )}
                    </div>
                </header>

                {loading ? (
                    <div style={{ display: 'flex', justifyContent: 'center', padding: '5rem' }}>
                        <Loader2 className="animate-spin" size={48} color="var(--primary)" />
                    </div>
                ) : (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        style={{
                            display: 'grid',
                            gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
                            gap: '2rem'
                        }}
                    >
                        {filteredProducts.map((product) => (
                            <ProductCard
                                key={product.id}
                                product={product}
                                canEdit={!!user}
                                onEdit={(p) => { setEditingProduct(p); setIsModalOpen(true); }}
                                onDelete={handleDelete}
                            />
                        ))}
                    </motion.div>
                )}

                {!loading && filteredProducts.length === 0 && (
                    <div style={{ textAlign: 'center', padding: '4rem', color: 'var(--text-secondary)' }}>
                        <p style={{ fontSize: '1.25rem' }}>No products found matching your search.</p>
                    </div>
                )}
            </main>

            {/* Create/Edit Modal */}
            <ProductModal
                key={editingProduct ? `edit-${editingProduct.id}` : 'create'}
                isOpen={isModalOpen}
                onClose={() => { setIsModalOpen(false); setEditingProduct(null); }}
                onSubmit={editingProduct ? handleUpdate : handleCreate}
                initialData={editingProduct}
                title={editingProduct ? 'Edit Product' : 'Add New Product'}
            />
        </div>
    );
};
