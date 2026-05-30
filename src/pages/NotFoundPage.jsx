import Seo from "../components/common/Seo";

function NotFoundPage() {
  return (
    <>
      <Seo
        title="Page Not Found | Aegis Systems"
        description="The requested page could not be found."
        path="/404"
      />
      <section>
        <div className="container">
          <h2>Page Not Found</h2>
          <p className="lead">The page you requested does not exist.</p>
        </div>
      </section>
    </>
  );
}

export default NotFoundPage;
