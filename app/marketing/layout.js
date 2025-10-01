import "../../styles/globals.css";
import Navbar from "../../components/marketing/Navbar";
import Footer from "../../components/marketing/Footer";

export const metadata = {
    title: "Review SaaS – Google Review Filter & Rating Booster",
    description: "Filter 1–3★ to private feedback, route 4–5★ to Google Reviews.",
};

export default function MarketingLayout({ children }) {
    return (
        <html lang="en">
            <body className="min-h-screen flex flex-col bg-neutral-50 text-neutral-900">
                <Navbar />
                <main className="flex-1">{children}</main>
                <Footer />
            </body>
        </html>
    );
}
