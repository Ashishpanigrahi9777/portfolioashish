
const FloatingElements = () => {
  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden">
      {/* Large floating circles */}
      <div className="absolute top-20 left-10 w-32 h-32 bg-blue-500/10 rounded-full animate-float blur-xl"></div>
      <div className="absolute top-40 right-20 w-24 h-24 bg-purple-500/10 rounded-full animate-float blur-xl" style={{ animationDelay: '2s' }}></div>
      <div className="absolute bottom-32 left-1/4 w-40 h-40 bg-pink-500/10 rounded-full animate-float blur-xl" style={{ animationDelay: '4s' }}></div>
      
      {/* Medium floating shapes */}
      <div className="absolute top-1/3 right-1/3 w-16 h-16 bg-cyan-500/10 rounded-lg animate-float blur-lg" style={{ animationDelay: '1s' }}></div>
      <div className="absolute bottom-1/4 right-10 w-20 h-20 bg-indigo-500/10 rounded-full animate-float blur-lg" style={{ animationDelay: '3s' }}></div>
      
      {/* Small floating dots */}
      <div className="absolute top-1/2 left-20 w-8 h-8 bg-blue-400/20 rounded-full animate-float blur-sm" style={{ animationDelay: '0.5s' }}></div>
      <div className="absolute top-3/4 right-1/4 w-6 h-6 bg-purple-400/20 rounded-full animate-float blur-sm" style={{ animationDelay: '2.5s' }}></div>
      <div className="absolute bottom-20 left-1/2 w-10 h-10 bg-pink-400/20 rounded-full animate-float blur-sm" style={{ animationDelay: '1.5s' }}></div>
    </div>
  );
};

export default FloatingElements;
