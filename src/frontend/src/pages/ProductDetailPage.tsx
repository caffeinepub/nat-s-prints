import { useParams, Link, useNavigate } from '@tanstack/react-router';
import { ArrowLeft, ShoppingCart } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { useGetProduct } from '@/hooks/useProducts';
import { useCart } from '@/cart/CartContext';
import { useState } from 'react';

export default function ProductDetailPage() {
  const { productId } = useParams({ from: '/products/$productId' });
  const navigate = useNavigate();
  const { data: product, isLoading, error } = useGetProduct(BigInt(productId));
  const { addItem } = useCart();
  const [isAdding, setIsAdding] = useState(false);

  const handleAddToCart = () => {
    if (!product) return;
    setIsAdding(true);
    addItem({
      id: product.id,
      name: product.name,
      price: product.price,
      quantity: 1,
    });
    setTimeout(() => {
      setIsAdding(false);
      navigate({ to: '/cart' });
    }, 300);
  };

  if (isLoading) {
    return (
      <div className="container mx-auto px-4 py-12">
        <div className="animate-pulse">
          <div className="h-8 bg-muted rounded w-32 mb-8" />
          <div className="grid md:grid-cols-2 gap-12">
            <div className="h-96 bg-muted rounded-lg" />
            <div className="space-y-4">
              <div className="h-10 bg-muted rounded w-3/4" />
              <div className="h-6 bg-muted rounded w-1/4" />
              <div className="h-32 bg-muted rounded" />
              <div className="h-12 bg-muted rounded w-48" />
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (error || !product) {
    return (
      <div className="container mx-auto px-4 py-12">
        <Link to="/products">
          <Button variant="ghost" className="mb-8 gap-2">
            <ArrowLeft className="h-4 w-4" /> Back to Products
          </Button>
        </Link>
        <Card className="bg-destructive/10 border-destructive/20">
          <CardHeader>
            <CardTitle className="text-destructive">Product Not Found</CardTitle>
            <CardDescription>The product you're looking for doesn't exist or has been removed.</CardDescription>
          </CardHeader>
        </Card>
      </div>
    );
  }

  const priceInDollars = Number(product.price) / 100;

  return (
    <div className="container mx-auto px-4 py-12">
      <Link to="/products">
        <Button variant="ghost" className="mb-8 gap-2">
          <ArrowLeft className="h-4 w-4" /> Back to Products
        </Button>
      </Link>

      <div className="grid md:grid-cols-2 gap-12">
        <div className="relative">
          <img
            src="/assets/generated/product-placeholder.dim_800x600.png"
            alt={product.name}
            className="w-full rounded-lg shadow-lg"
          />
        </div>

        <div className="space-y-6">
          <div>
            <h1 className="text-4xl font-bold text-foreground mb-2">{product.name}</h1>
            <p className="text-3xl font-bold text-primary">${priceInDollars.toFixed(2)}</p>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Description</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground whitespace-pre-wrap">{product.description}</p>
            </CardContent>
          </Card>

          <Button size="lg" className="w-full gap-2" onClick={handleAddToCart} disabled={isAdding}>
            <ShoppingCart className="h-5 w-5" />
            {isAdding ? 'Adding to Cart...' : 'Add to Cart'}
          </Button>

          <Card className="bg-muted/30">
            <CardContent className="pt-6">
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>✓ High-quality 3D printed material</li>
                <li>✓ Precision crafted</li>
                <li>✓ Quality inspected</li>
                <li>✓ Fast shipping</li>
              </ul>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
