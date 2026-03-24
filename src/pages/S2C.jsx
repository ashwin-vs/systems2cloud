// src/pages/S2C.jsx
import SEO from '../Components/SEO';

const S2CPage = () => {
    return (
        <>
            <SEO
                title="What is S2C? - Systems2Cloud Explained"
                description="S2C stands for Systems2Cloud. Learn about our S2C approach..."
                canonical="/s2c"
                faqItems={[
                    {
                        question: "What does S2C stand for?",
                        answer: "S2C stands for Systems2Cloud, our approach to cloud migration."
                    }
                ]}
            />

            <main className="min-h-screen p-6">
                <div className="max-w-4xl mx-auto">
                    {/* Main heading with abbreviation */}
                    <h1 className="text-4xl font-bold mb-4">
                        Welcome to <span className="text-blue-600">S2C</span> Solutions
                    </h1>

                    {/* Explanation of S2C */}
                    <div className="bg-gray-50 p-4 rounded-lg mb-6">
                        <p className="text-lg mb-2">
                            <strong>S2C stands for <span className="text-blue-600">Systems2Cloud</span></strong> -
                            our innovative approach to cloud migration and digital transformation.
                        </p>
                        <p>
                            At S2C (Systems2Cloud), we specialize in helping businesses transition their
                            systems to the cloud efficiently and securely.
                        </p>
                    </div>

                    {/* Content sections with S2C keywords */}
                    <section className="mb-8">
                        <h2 className="text-2xl font-semibold mb-4">What is S2C Migration?</h2>
                        <p className="mb-3">
                            <strong>S2C migration</strong> refers to our proven process of moving
                            your existing systems to cloud infrastructure. Our S2C approach ensures:
                        </p>
                        <ul className="list-disc pl-5 space-y-2">
                            <li>Minimal downtime during <strong>S2C transition</strong></li>
                            <li>Cost-effective <strong>S2C solutions</strong></li>
                            <li>Scalable <strong>Systems2Cloud</strong> architecture</li>
                            <li>Secure <strong>S2C implementation</strong></li>
                        </ul>
                    </section>

                    {/* Internal links for SEO */}
                    <section className="bg-blue-50 p-6 rounded-lg">
                        <h3 className="text-xl font-semibold mb-4">Explore More About S2C:</h3>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <a
                                href="/"
                                className="block p-4 bg-white rounded shadow hover:shadow-md transition"
                                title="Homepage - Systems2Cloud"
                            >
                                <h4 className="font-medium text-blue-600">Homepage</h4>
                                <p className="text-sm text-gray-600">Back to Systems2Cloud home</p>
                            </a>
                            <a
                                href="/services"
                                className="block p-4 bg-white rounded shadow hover:shadow-md transition"
                                title="S2C Services"
                            >
                                <h4 className="font-medium text-blue-600">S2C Services</h4>
                                <p className="text-sm text-gray-600">Our complete S2C service offerings</p>
                            </a>
                        </div>
                    </section>

                    {/* FAQ about S2C */}
                    <section className="mt-8">
                        <h2 className="text-2xl font-semibold mb-4">Frequently Asked Questions</h2>
                        <div className="space-y-4">
                            <div className="border-b pb-4">
                                <h3 className="font-medium text-lg">What does S2C mean?</h3>
                                <p className="text-gray-700">S2C is the abbreviation for <strong>Systems2Cloud</strong>, representing our approach to cloud migration.</p>
                            </div>
                            <div className="border-b pb-4">
                                <h3 className="font-medium text-lg">Is S2C different from regular cloud migration?</h3>
                                <p className="text-gray-700">Yes, our <strong>S2C approach</strong> includes proprietary methodologies and tools for smoother transitions.</p>
                            </div>
                        </div>
                    </section>
                </div>
            </main>
        </>
    );
};

export default S2CPage;