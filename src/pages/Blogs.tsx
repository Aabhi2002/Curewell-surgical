import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Link } from "react-router-dom";

const Blogs = () => {
  const posts = [
    {
      title: "Understanding Joint Replacement Surgery",
      category: "Orthopaedics",
      excerpt:
        "A comprehensive guide to knee and hip replacement procedures, recovery expectations, and post-operative care.",
      date: "March 15, 2024",
    },
    {
      title: "Benefits of Laparoscopic Surgery",
      category: "General Surgery",
      excerpt:
        "Explore how minimally invasive techniques reduce recovery time and improve surgical outcomes.",
      date: "March 10, 2024",
    },
    {
      title: "Managing Chronic Sinusitis: Surgical Options",
      category: "ENT",
      excerpt:
        "When medical management isn't enough, FESS can provide lasting relief from chronic sinus conditions.",
      date: "March 5, 2024",
    },
    {
      title: "Breast Cancer Surgery: What to Expect",
      category: "Surgical Oncology",
      excerpt:
        "Understanding surgical options, reconstruction possibilities, and multidisciplinary care in breast cancer.",
      date: "February 28, 2024",
    },
    {
      title: "Reconstructive Surgery After Trauma",
      category: "Plastic Surgery",
      excerpt:
        "How modern reconstructive techniques restore function and appearance after significant injuries.",
      date: "February 20, 2024",
    },
    {
      title: "Preparing for Your Surgery: A Patient Guide",
      category: "General",
      excerpt:
        "Essential steps to prepare mentally and physically for a surgical procedure.",
      date: "February 15, 2024",
    },
  ];

  return (
    <div className="min-h-screen" style={{ background: 'linear-gradient(135deg, hsl(var(--background-gradient-start)), hsl(var(--background-gradient-end)))' }}>
      <Header />
      <main>
        <section className="relative overflow-hidden py-20" style={{ background: 'linear-gradient(135deg, #1E4D8C, #2D6AB0)' }}>
          <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(circle at 40% 50%, rgba(255,255,255,0.2), transparent 50%)' }} />
          <div className="container mx-auto px-4 text-center">
            <h1 className="mb-4 text-5xl font-bold">Surgical Insights & Patient Guides</h1>
            <p className="mx-auto max-w-2xl text-xl text-primary-foreground/90">
              Educational resources and expert guidance for informed surgical decisions.
            </p>
          </div>
        </section>

        <section className="py-16">
          <div className="container mx-auto px-4">
            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
              {posts.map((post, index) => (
                <article
                  key={index}
                  className="group rounded-2xl border border-border/50 bg-card p-6 shadow-lg transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl hover:border-accent/30"
                >
                  <div className="mb-3 inline-block rounded-full bg-gradient-to-r from-accent/20 to-primary/20 px-3 py-1 text-sm font-medium text-accent transition-all group-hover:from-accent/30 group-hover:to-primary/30">
                    {post.category}
                  </div>
                  <h2 className="mb-2 text-2xl font-bold text-card-foreground transition-colors group-hover:text-accent">
                    {post.title}
                  </h2>
                  <p className="mb-4 text-sm text-muted-foreground">
                    {post.date}
                  </p>
                  <p className="mb-4 text-muted-foreground">{post.excerpt}</p>
                  <Link
                    to="#"
                    className="font-medium text-accent hover:underline"
                  >
                    Read More →
                  </Link>
                </article>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default Blogs;
