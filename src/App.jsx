
import { useState, useEffect } from "react";
import Handlebars from "handlebars";
import "./App.css";

// Register custom currency helper
Handlebars.registerHelper("formatCurrency", function (price) {
  return "$" + Number(price).toFixed(2);
});

// Handlebars template
const templateSource = `
  <div class="product-card">

    <div class="product-image">
      <img src="{{thumbnail}}" alt="{{title}}" />
    </div>

    <div class="product-content">

      <span class="product-label">PRODUCT DETAILS</span>

      <h2>{{title}}</h2>

      <div class="price-section">
        <span class="price-label">Price</span>
        <p class="price">{{formatCurrency price}}</p>
      </div>

      <div class="discount">
        {{discountPercentage}}% Discount Available
      </div>

      <div class="tag-section">
        <h3>Product Categories</h3>

        <div class="tags">
          {{#each tags}}
            <span class="tag {{#if @first}}first-tag{{/if}}">
              {{this}}
            </span>
          {{/each}}
        </div>
      </div>

      <div class="product-footer">
        Product fetched from DummyJSON API
      </div>

    </div>
  </div>
`;

// Compile Handlebars template
const compiledTemplate = Handlebars.compile(templateSource);

function App() {
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Fetch product data
  useEffect(() => {
    fetch("https://dummyjson.com/products/1")
      .then((response) => {
        if (!response.ok) {
          throw new Error("Failed to fetch product");
        }

        return response.json();
      })
      .then((data) => {
        setProduct(data);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, []);

  // Loading state
  if (loading) {
    return <p className="status">Loading product...</p>;
  }

  // Error state
  if (error || !product) {
    return <p className="status">{error || "Product not found."}</p>;
  }

  // Render Handlebars template
  const html = compiledTemplate(product);

  return (
    <main className="app-container">
      <h1 className="page-title">Product Information</h1>

      <p className="page-description">
        Product details fetched using React and Handlebars
      </p>

      <div dangerouslySetInnerHTML={{ __html: html }} />
    </main>
  );
}

export default App;
