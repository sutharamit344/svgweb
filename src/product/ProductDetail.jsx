import { useParams } from "react-router-dom";
import { graniteList } from "./productsData";


const ProductDetail = () => {
  const { id } = useParams();
  const product = graniteList.find((g) => g.id === Number(id));

  if (!product) return null;

  return (
    <section className="min-h-screen bg-black text-white px-6 py-16">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 mt-10">
        {/* Image */}
        <div className="relative rounded-2xl overflow-hidden border border-white/10">
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-[500px] object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
        </div>

        {/* Content */}
        <div className="flex flex-col justify-center">
          <p className="text-xs uppercase tracking-widest text-amber-400">
            {product.color} Granite
          </p>

          <h1 className="mt-3 text-4xl font-semibold">{product.name}</h1>

          <p className="mt-5 text-gray-400 leading-relaxed max-w-xl">
            {product.description}
          </p>

          {/* Usage */}
          <div className="mt-6">
            <p className="text-sm text-gray-300 mb-2">Recommended Usage</p>
            <div className="flex flex-wrap gap-3">
              {product.usage.map((u) => (
                <span
                  key={u}
                  className="
                    text-xs px-4 py-2 rounded-full
                    border border-white/10
                    bg-white/5
                    text-gray-300
                  "
                >
                  {u}
                </span>
              ))}
            </div>
          </div>

          {/* Actions */}
          <div className="mt-10 flex gap-4">
            <button
              className="
                px-6 py-3 rounded-lg text-sm font-medium
                bg-amber-500 text-black
                hover:bg-amber-400 transition
              "
            >
              Get Quote
            </button>

            <button
              className="
                px-6 py-3 rounded-lg text-sm font-medium
                border border-white/20
                text-white hover:bg-white/10 transition
              "
            >
              Contact Supplier
            </button>
          </div>
        </div>
      </div>

      {/* Extra Info */}
      <div className="max-w-7xl mx-auto mt-20 grid grid-cols-1 md:grid-cols-3 gap-8">
        {[
          { title: "Finish", value: "Polished / Leather" },
          { title: "Thickness", value: "16mm / 18mm / 20mm" },
          { title: "Origin", value: "India" },
        ].map((item) => (
          <div
            key={item.title}
            className="
              rounded-xl p-6 bg-white/5
              border border-white/10
            "
          >
            <p className="text-xs uppercase text-gray-400 tracking-widest">
              {item.title}
            </p>
            <p className="mt-2 text-lg font-medium">{item.value}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default ProductDetail;
