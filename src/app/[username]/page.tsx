import { db } from '@/lib/db';
import { notFound } from 'next/navigation';
import PortfolioRenderer from '@/components/shared/PortfolioRenderer';
import { Metadata } from 'next';
import { PortfolioData } from '@/lib/store';

interface PublicPortfolioPageProps {
  params: Promise<{ username: string }>;
}

async function getPortfolioByUsername(username: string) {
  try {
    const portfolio = await db.portfolio.findUnique({
      where: { username: username.toLowerCase() },
      include: {
        personal: true,
        socialLinks: true,
        education: true,
        experience: true,
        projects: true,
        skills: true,
        certificates: true,
        achievements: true,
        themeSettings: true,
        seoSettings: true,
      },
    });
    return portfolio;
  } catch {
    return null;
  }
}

export async function generateMetadata({ params }: PublicPortfolioPageProps): Promise<Metadata> {
  const { username } = await params;
  const portfolio = await getPortfolioByUsername(username);

  if (!portfolio) {
    return {
      title: 'Portfolio Not Found',
    };
  }

  const seo = portfolio.seoSettings;
  const personal = portfolio.personal;

  return {
    title: seo?.title || personal?.name || `${username}'s Portfolio`,
    description: seo?.description || personal?.bio || `Check out ${username}'s portfolio`,
    keywords: seo?.keywords || undefined,
    openGraph: {
      title: seo?.title || personal?.name || `${username}'s Portfolio`,
      description: seo?.description || personal?.bio || '',
      images: seo?.ogImage ? [seo.ogImage] : personal?.profileImage ? [personal.profileImage] : [],
    },
    robots: seo?.visibility === false ? { index: false, follow: false } : undefined,
  };
}

export default async function PublicPortfolioPage({ params }: PublicPortfolioPageProps) {
  const { username } = await params;
  const portfolio = await getPortfolioByUsername(username);

  if (!portfolio) {
    notFound();
  }

  if (!portfolio.published) {
    notFound();
  }

  return (
    <main>
      <PortfolioRenderer data={portfolio as unknown as PortfolioData} />
    </main>
  );
}
