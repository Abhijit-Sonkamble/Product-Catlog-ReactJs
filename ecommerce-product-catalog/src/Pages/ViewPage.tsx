import { useEffect, useState } from "react";
import axios from "axios";
import { useParams, useNavigate } from "react-router";

export default function ViewPage() {
  const [viewData, setViewData] = useState<any>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  const { id } = useParams();
  const navigate = useNavigate();

  useEffect(() => {
    setLoading(true);
    setError(null);
    axios
      .get(`https://fakestoreapi.com/products/${id}`)
      .then((response) => {
        setViewData(response.data);
      })
      .catch((error) => {
        console.log(error);
        setError("Failed to fetch data");
      })
      .finally(() => {
        setLoading(false);
      });
  }, [id]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 p-4 md:p-10 font-sans text-gray-800 antialiased">
      <div className="max-w-4xl mx-auto">
        
        {/* Back Button */}
        <button 
          onClick={() => navigate(-1)} 
          className="inline-flex items-center gap-2 text-sm font-semibold text-gray-600 hover:text-gray-900 mb-6 group transition-colors"
        >
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className="w-4 h-4 transform group-hover:-translate-x-1 transition-transform">
            <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 19.5 3 12m0 0 7.5-7.5M3 12h18" />
          </svg>
          Back to Dashboard
        </button>

        {/* 1. Loading State */}
        {loading && (
          <div className="flex flex-col items-center justify-center py-32 bg-white rounded-3xl shadow-sm border border-gray-100">
            <div className="animate-spin rounded-full h-12 w-12 border-4 border-blue-600 border-t-transparent mb-4"></div>
            <p className="text-gray-500 font-medium tracking-wide">Loading product information...</p>
          </div>
        )}

        {/* 2. Error State */}
        {error && !loading && (
          <div className="flex flex-col items-center justify-center py-20 bg-red-50 rounded-3xl border border-red-100 p-6 text-center">
            <div className="p-3 bg-red-100 rounded-full text-red-600 mb-4 shadow-sm">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-6 h-6">
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m9-.75a9 9 0 1 1-18 0 9 9 0 0 1 18 0Zm-9 3.75h.008v.008H12v-.008Z" />
              </svg>
            </div>
            <p className="text-red-700 font-bold text-xl">{error}</p>
            <p className="text-red-500 text-sm mt-1">Please try again after some time.</p>
          </div>
        )}

        {/* 3. Main Beautiful Card (No Scrolling layout) */}
        {!loading && !error && viewData && (
          <div className="bg-white rounded-3xl shadow-md border border-gray-100/80 overflow-hidden grid grid-cols-1 md:grid-cols-2 gap-8 p-6 md:p-8">
            
            {/* Left Side: Product Image Showcase */}
            <div className="flex items-center justify-center bg-gray-50/50 rounded-2xl p-8 border border-gray-100 group min-h-[300px] md:min-h-[400px]">
              <img 
                src={viewData.image} 
                className="max-h-80 max-w-full object-contain mix-blend-multiply transform group-hover:scale-105 transition-transform duration-300" 
                alt={viewData.title} 
              />
            </div>

            {/* Right Side: Structured Details Content */}
            <div className="flex flex-col justify-between space-y-6">
              <div>
                {/* Category Badge */}
                <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold tracking-wider uppercase bg-blue-50 text-blue-700 mb-3">
                  {viewData.category}
                </span>

                {/* Product Name */}
                <h1 className="text-2xl md:text-3xl font-extrabold text-gray-900 leading-tight">
                  {viewData.title}
                </h1>

                {/* Ratings block */}
                <div className="flex items-center gap-4 mt-3">
                  <div className="flex items-center gap-1 bg-amber-50 px-2.5 py-1 rounded-lg border border-amber-200">
                    <span className="text-amber-500 text-sm">★</span>
                    <span className="font-bold text-sm text-amber-900">{viewData.rating?.rate ?? "N/A"}</span>
                  </div>
                  <span className="text-sm text-gray-500 font-medium">
                    Verified Reviews: <strong className="text-gray-700">{viewData.rating?.count ?? 0}</strong>
                  </span>
                </div>

                {/* Divider */}
                <hr className="my-5 border-gray-100" />

                {/* Price Tag */}
                <div className="mb-4">
                  <span className="text-xs text-gray-400 block font-semibold uppercase tracking-wider">Price</span>
                  <div className="text-3xl font-black text-gray-900 mt-0.5">
                    ${viewData.price}
                  </div>
                </div>

                {/* Description */}
                <div>
                  <span className="text-xs text-gray-400 block font-semibold uppercase tracking-wider mb-1">Description</span>
                  <p className="text-gray-600 text-sm leading-relaxed text-justify">
                    {viewData.description}
                  </p>
                </div>
              </div>

              {/* Action Button */}
              <div className="pt-4">
                <button className="w-full bg-gray-900 hover:bg-gray-800 text-white font-bold py-3.5 px-6 rounded-xl shadow-lg hover:shadow-xl transition-all active:scale-[0.99]">
                  Proceed to Purchase
                </button>
              </div>

            </div>
          </div>
        )}
      </div>
    </div>
  );
}