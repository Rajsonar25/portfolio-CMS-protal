import { redirect } from 'next/navigation';
import { getCurrentUser } from '@/lib/actions/auth';
import { getPortfolioAction } from '@/lib/actions/portfolio';
import EditorLayoutClient from './EditorLayoutClient';

export default async function EditorLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const user = await getCurrentUser();
  if (!user) {
    redirect('/login');
  }

  const response = await getPortfolioAction();
  if (!response.success || !response.data) {
    redirect('/login');
  }

  return (
    <EditorLayoutClient initialData={response.data}>
      {children}
    </EditorLayoutClient>
  );
}
