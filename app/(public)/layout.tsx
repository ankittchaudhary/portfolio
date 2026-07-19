import "@/app/globals.css"
import Navbar from "@/components/features/Navbar";


export default function PublicLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <>
            <Navbar />
            <main>{children}</main>
        </>
    );
}