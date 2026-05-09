import Link from "next/link";

export default function ReturnPolicy() {
    return (
        <main className="min-h-screen bg-black">
            <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
                {/* Header */}
                <div className="mb-12">
                    <Link href="/" className="text-primary hover:text-primary/80 mb-6 inline-block">
                        ← Back
                    </Link>
                    <h1 className="mb-2 text-4xl font-bold text-white">Return Policy</h1>
                    <p className="text-secondary">Last Updated: May 07, 2026</p>
                </div>

                <div className="space-y-10 text-secondary">
                    {/* Refunds Section */}
                    <section>
                        <h2 className="mb-6 text-2xl font-bold text-white">REFUNDS</h2>

                        <p className="mb-6">
                            All sales are final and no refund will be issued.
                        </p>

                        <p className="mb-6">
                            All refund requests must be taken up with the individual Field Owners.
                            TACPLAY has a <strong>no refund for no shows</strong> policy.
                        </p>
                    </section>

                    {/* Questions Section */}
                    <section>
                        <h2 className="mb-4 text-2xl font-bold text-white">QUESTIONS</h2>
                        <p>
                            If you have any questions concerning our return policy, please contact us at:
                        </p>
                        <p className="mt-4">
                            Email: <a href="mailto:info@tacplay.eu" className="text-primary hover:underline">info@tacplay.eu</a>
                        </p>
                    </section>

                    {/* <div className="pt-12 border-t border-white/10 text-center text-xs text-secondary/60">
                        © 2026 TACPLAY EUROPE S.L. All rights reserved.
                    </div> */}
                </div>
            </div>
        </main>
    );
}