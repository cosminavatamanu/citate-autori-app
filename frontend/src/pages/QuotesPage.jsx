import { useEffect, useState } from "react";
import { Link } from "react-router-dom"; 
import QuoteCard from "../components/QuoteCard"; 
import { getAllQuotes } from "../api/quotesApi"; 

export default function QuotesPage() {
  const [quotes, setQuotes] = useState([]); 
  const [loading, setLoading] = useState(true); 
  const [error, setError] = useState(null); 

  useEffect(() => {
    getAllQuotes() 
      .then(data => setQuotes(data)) 
      .catch(err => setError(err.message))
      .finally(() => setLoading(false)); 
  }, []); 

  if (loading) return <div className="min-h-screen flex items-center justify-center bg-brand-light"><p className="text-brand animate-pulse">Se încarcă...</p></div>; 
  if (error) return <div className="min-h-screen flex items-center justify-center bg-brand-light"><p className="text-red-500">{error}</p></div>; 

  return (
    <div className="min-h-screen bg-brand-light"> 
      <header className="sticky top-0 z-10 bg-white shadow-sm"> 
        <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between"> 
          <h1 className="text-2xl font-bold text-brand">Citate Autori Celebri</h1> 
          <Link to="/manage" className="px-4 py-2 bg-brand text-white rounded-lg">Administrează</Link> 
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 py-8"> 
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"> 
          {quotes.map(q => ( 
            <QuoteCard key={q.id} quote={q} /> 
          ))}
        </div>
      </main>
    </div>
  );
}