import { notFound } from 'next/navigation';
import {
  getProductBySlug,
  getProductReviews,
  getRelatedProducts,
} from '@/lib/data/catalog';
import { ProductDetailClient } from '@/components/store/ProductDetailClient';

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = await getProductBySlug(slug);

  if (!product) {
    notFound();
  }

  const [reviews, relatedProducts] = await Promise.all([
    getProductReviews(product.id),
    getRelatedProducts(product.id, product.category_id),
  ]);

  return (
    <ProductDetailClient
      product={product}
      initialReviews={reviews}
      relatedProducts={relatedProducts}
    />
  );
}
