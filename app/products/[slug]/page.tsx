import React from "react";
import postData from "@/PostData";
import { notFound } from "next/navigation";
import ProductClient from "./ProductClient";

type Props = {
  params: {
    slug: string;
  };
};

const ProductDetails = ({ params }: Props) => {
  const product = postData.find((item) => item.slug === params.slug);

  if (!product) return notFound();

  return <ProductClient product={product} />;
};

export default ProductDetails;

export async function generateStaticParams() {
  return postData.map((item) => ({
    slug: item.slug,
  }));
}

export const dynamicParams = false;
