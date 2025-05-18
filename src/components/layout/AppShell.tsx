
import { PixelFlowerIcon } from '@/components/icons/PixelFlowerIcon';

export function AppShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen flex flex-col">
      <header className="bg-primary text-primary-foreground p-4 shadow-md sticky top-0 z-50">
        <div className="container mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2">
            <PixelFlowerIcon className="w-8 h-8 text-accent" />
            <h1 className="pixel-font text-l">Pixel Bloom</h1>
          </div>
          {/* Navigation items can go here */}
        </div>
      </header>
      <main className="flex-grow container mx-auto p-4 sm:p-6 md:p-8">
        {children}
      </main>
      <footer className="text-center p-4 text-muted-foreground text-sm">
        <p>&copy; {new Date().getFullYear()} Pixel Bloom. Made with &hearts;.</p>
      </footer>
    </div>
  );
}
