import { AppHeader } from "@/components/app-header"
import { BottomNav } from "@/components/bottom-nav"

export default function AppLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="mx-auto min-h-screen max-w-lg">
      <AppHeader />
      <main className="pb-24">{children}</main>
      <BottomNav />
    </div>
  )
}
