import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function Loading() {
    return (
        <>
            <Navbar />

            <section>
                <div className="max-w-6xl mx-auto px-6 py-14 min-h-[70vh] animate-pulse">
                    <div className="h-8 w-40 bg-base-300 rounded mx-auto mb-10" />

                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
                        <div className="lg:col-span-2 space-y-6">
                            {[1, 2].map((item) => (
                                <div key={item} className="flex gap-4 border-b border-base-300 pb-6">
                                    <div className="w-24 h-32 bg-base-300 rounded" />

                                    <div className="flex-1 space-y-3">
                                        <div className="h-5 w-40 bg-base-300 rounded" />
                                        <div className="h-4 w-24 bg-base-300 rounded" />
                                        <div className="h-5 w-16 bg-base-300 rounded" />
                                        <div className="h-8 w-24 bg-base-300 rounded" />
                                    </div>
                                </div>
                            ))}
                        </div>

                        <div className="bg-base-200 p-6 space-y-4">
                            <div className="h-6 w-32 bg-base-300 rounded" />
                            <div className="h-4 w-full bg-base-300 rounded" />
                            <div className="h-4 w-full bg-base-300 rounded" />
                            <div className="h-10 w-full bg-base-300 rounded" />
                        </div>
                    </div>
                </div>
            </section>

            <Footer />
        </>
    );
}
