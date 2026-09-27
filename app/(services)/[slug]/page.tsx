import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import ServiceImageGallery from "./ServiceImageGallery";
import styles from "./ServicePortfolio.module.css";
import { getServicePortfolio, servicePortfolios } from "./serviceData";

type ServicePageProps = {
  params: Promise<{ slug: string }>;
};

export const dynamicParams = false;

export async function generateStaticParams() {
  return servicePortfolios.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({
  params,
}: ServicePageProps): Promise<Metadata> {
  const { slug } = await params;
  const service = getServicePortfolio(slug);

  if (!service) {
    return {};
  }

  return {
    title: service.label,
    description: service.seoDescription,
  };
}

export default async function ServicePortfolioPage({
  params,
}: ServicePageProps) {
  const { slug } = await params;
  const service = getServicePortfolio(slug);

  if (!service) {
    notFound();
  }

  return (
    <article className={styles.page}>
      <header className={styles.header}>
        <div className={styles.container}>
          <Link href="/#services" className={styles.backLink}>
            All services
          </Link>
          <h1>{service.label}</h1>
        </div>
      </header>

      <ServiceImageGallery label={service.label} images={service.images} />
    </article>
  );
}
