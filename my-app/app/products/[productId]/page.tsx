export default async function ProductDetails({
  params,
}: {
  params: Promise<{ productId: string }>;
}) {
  const productId = (await params).productId;

  return (
    <>
      <h1>Products List</h1>
      <p>Selected Product ID: {productId}</p>
    </>
  );
}
