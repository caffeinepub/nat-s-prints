import ProductCard from '@/components/ProductCard';
import { useGetAllProducts } from '@/hooks/useProducts';
import { Card, CardHeader } from '@/components/ui/card';

export default function ProductsPage() {
  const { data: products, isLoading, error } = useGetAllProducts();

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-foreground mb-2">Our Products</h1>
        <p className="text-muted-foreground">Browse our collection of 3D printed items</p>
      </div>

      {error && (
        <div className="bg-destructive/10 text-destructive px-4 py-3 rounded-lg mb-6">
          Failed to load products. Please try again later.
        </div>
      )}

      {isLoading ? (
        <div className="grid md:grid-cols-3 lg:grid-cols-4 gap-6">
          {[1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
            <Card key={i} className="animate-pulse">
              <div className="h-64 bg-muted" />
              <CardHeader>
                <div className="h-6 bg-muted rounded w-3/4 mb-2" />
                <div className="h-4 bg-muted rounded w-1/2" />
              </CardHeader>
            </Card>
          ))}
        </div>
      ) : products && products.length > 0 ? (
        <div className="grid md:grid-cols-3 lg:grid-cols-4 gap-6">
          {products.map((product) => (
            <ProductCard key={product.id.toString()} product={product} />
          ))}
        </div>
      ) : (
        <div className="text-center py-20">
          <p className="text-muted-foreground text-lg">No products available yet. Check back soon!</p>
        </div>
      )}
    </div>
  );
}
