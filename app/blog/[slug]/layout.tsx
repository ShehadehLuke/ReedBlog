import { Suspense } from "react";
export default function BlogLayout({ children }: { children: React.ReactNode }) {
    return (
        <div className="flex flex-col items-center justify-center h-screen">
            <Suspense fallback={
                <div className="flex flex-col items-center justify-center h-screen">
                    <div className="animate-spin rounded-full h-32 w-32 border-t-2 border-b-2 border-primary"></div>
                </div>
            }>
                {children}
            </Suspense>
        </div>
    );
}