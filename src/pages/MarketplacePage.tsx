import { useState } from 'react';
import { Search, Filter, X } from 'lucide-react';
import { motion } from 'motion/react';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { ProductCard } from '../components/ProductCard';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '../components/ui/dialog';
import { Badge } from '../components/ui/badge';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';
import { ProductGridAnimation } from '../components/animations/ProductGridAnimation';
import { MarketplaceAnimation } from '../components/animations/MarketplaceAnimation';
import { products } from '../data/mockData';

export function MarketplacePage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedProduct, setSelectedProduct] = useState<typeof products[0] | null>(null);
  const [categoryFilter, setCategoryFilter] = useState<string>('all');

  const categories = ['all', 'Bags', 'Home', 'Apparel', 'Accessories'];

  const filteredProducts = products.filter((product) => {
    const matchesSearch = product.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.fabric.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = categoryFilter === 'all' || product.category === categoryFilter;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="w-full">
      {/* Header */}
      <section className="border-b bg-white dark:bg-background relative overflow-hidden">
        {/* Animated Background */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none opacity-30">
          <motion.div
            className="absolute -top-20 -right-20 w-64 h-64 rounded-full bg-[#216E5A]/10 blur-3xl"
            animate={{
              scale: [1, 1.2, 1],
              opacity: [0.3, 0.6, 0.3],
            }}
            transition={{
              duration: 8,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          />
        </div>

        <div className="container mx-auto max-w-7xl px-4 py-12 relative z-10">
          <div className="grid lg:grid-cols-2 gap-8 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <h1 className="mb-4">Curated Upcycled SKUs</h1>
              <p className="text-[#6B7280]">
                Every product is traceable, verified, and supports artisan livelihoods
              </p>

              {/* Search & Filters */}
              <div className="mt-8 flex flex-col gap-4">
                <div className="relative flex-1">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-[#6B7280]" size={20} />
                  <Input
                    type="text"
                    placeholder="Search by product, fabric, or color..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-10"
                  />
                </div>
                <div className="flex gap-2 overflow-x-auto">
                  {categories.map((category, index) => (
                    <motion.div
                      key={category}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.5, delay: index * 0.1 }}
                    >
                      <Button
                        onClick={() => setCategoryFilter(category)}
                        variant={categoryFilter === category ? 'default' : 'outline'}
                        className={
                          categoryFilter === category
                            ? 'bg-[#216E5A] hover:bg-[#165445]'
                            : 'border-[#216E5A] text-[#216E5A] hover:bg-[#216E5A] hover:text-white'
                        }
                      >
                        {category === 'all' ? 'All' : category}
                      </Button>
                    </motion.div>
                  ))}
                </div>
              </div>

              <motion.div 
                className="mt-4 flex items-center gap-2 text-[#6B7280]"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.5, delay: 0.6 }}
              >
                <Filter size={16} />
                <span>{filteredProducts.length} products found</span>
              </motion.div>
            </motion.div>

            {/* Animation */}
            <motion.div
              className="hidden lg:block"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.3 }}
            >
              <ProductGridAnimation />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Marketplace Scene Visualization */}
      <section className="py-16 bg-gradient-to-br from-[#F9FAFB] to-white dark:from-background dark:to-card">
        <div className="container mx-auto max-w-7xl px-4">
          <motion.div 
            className="mb-12 text-center"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="mb-4">Shop Artisan Creations</h2>
            <p className="text-[#6B7280]">
              Explore unique products from talented artisans transforming textile waste
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="flex justify-center"
          >
            <MarketplaceAnimation />
          </motion.div>
        </div>
      </section>

      {/* Product Grid */}
      <section className="py-12">
        <div className="container mx-auto max-w-7xl px-4">
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filteredProducts.map((product, index) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <ProductCard
                  {...product}
                  onViewDetails={() => setSelectedProduct(product)}
                />
              </motion.div>
            ))}
          </div>

          {filteredProducts.length === 0 && (
            <motion.div 
              className="py-24 text-center"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5 }}
            >
              <p className="text-[#6B7280]">
                No products found. Try adjusting your search or filters.
              </p>
            </motion.div>
          )}
        </div>
      </section>

      {/* Product Details Dialog */}
      <Dialog open={!!selectedProduct} onOpenChange={() => setSelectedProduct(null)}>
        <DialogContent className="max-w-4xl">
          {selectedProduct && (
            <>
              <DialogHeader>
                <DialogTitle>{selectedProduct.title}</DialogTitle>
                <DialogDescription>
                  {selectedProduct.description}
                </DialogDescription>
              </DialogHeader>
              <div className="grid gap-6 md:grid-cols-2">
                {/* Image Gallery */}
                <div className="space-y-4">
                  <div className="aspect-square overflow-hidden rounded-xl bg-[#FAFAF9]">
                    <ImageWithFallback
                      src={selectedProduct.image}
                      alt={selectedProduct.title}
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <div className="grid grid-cols-3 gap-2">
                    {[1, 2, 3].map((i) => (
                      <div key={i} className="aspect-square overflow-hidden rounded-lg bg-[#FAFAF9]">
                        <ImageWithFallback
                          src={selectedProduct.image}
                          alt={`${selectedProduct.title} view ${i}`}
                          className="h-full w-full object-cover opacity-60"
                        />
                      </div>
                    ))}
                  </div>
                </div>

                {/* Details */}
                <div className="space-y-6">
                  <div>
                    <div className="mb-2 flex items-center gap-2">
                      <Badge className="bg-[#1B9E77] hover:bg-[#1B9E77]">
                        Verified
                      </Badge>
                      <Badge variant="outline">Upcycled</Badge>
                    </div>
                    <div className="flex items-baseline gap-3">
                      <span className="text-[#216E5A]">৳{selectedProduct.price}</span>
                      <span className="text-[#6B7280]">${selectedProduct.priceUsd}</span>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <p className="text-[#6B7280]">Fabric</p>
                      <p>{selectedProduct.fabric}</p>
                    </div>
                    <div>
                      <p className="text-[#6B7280]">Color</p>
                      <p>{selectedProduct.color}</p>
                    </div>
                    <div>
                      <p className="text-[#6B7280]">Category</p>
                      <p>{selectedProduct.category}</p>
                    </div>
                    <div>
                      <p className="text-[#6B7280]">Sell-through</p>
                      <p>{selectedProduct.sellThrough}%</p>
                    </div>
                  </div>

                  <div className="rounded-xl border border-[#216E5A]/20 bg-[#216E5A]/5 p-4">
                    <h4 className="mb-2">Provenance Chain</h4>
                    <p className="mb-2 text-[#6B7280]">
                      QR Code: {selectedProduct.qrCode}
                    </p>
                    <div className="space-y-2 text-[#6B7280]">
                      <div className="flex items-center gap-2">
                        <div className="h-2 w-2 rounded-full bg-[#216E5A]"></div>
                        <span>Collected: Gazipur Factory</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <div className="h-2 w-2 rounded-full bg-[#216E5A]"></div>
                        <span>Produced by: {selectedProduct.artisan}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <div className="h-2 w-2 rounded-full bg-[#216E5A]"></div>
                        <span>Verified: Quality Check Passed</span>
                      </div>
                    </div>
                  </div>

                  <div className="rounded-xl border border-[#F29F05]/20 bg-[#F29F05]/5 p-4">
                    <h4 className="mb-2">Support the Artisan</h4>
                    <p className="text-[#6B7280]">
                      Each purchase directly supports {selectedProduct.artisan} and their community.
                    </p>
                  </div>

                  <Button className="w-full bg-[#216E5A] hover:bg-[#165445]">
                    Contact to Purchase
                  </Button>
                </div>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}