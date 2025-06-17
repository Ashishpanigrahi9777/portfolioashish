
import { Brain, Zap, Shield, Users, BarChart, Cpu } from 'lucide-react';

const features = [
  {
    icon: Brain,
    title: 'Advanced AI Models',
    description: 'State-of-the-art machine learning algorithms that adapt and learn from your data patterns.'
  },
  {
    icon: Zap,
    title: 'Lightning Fast',
    description: 'Process millions of data points in seconds with our optimized infrastructure.'
  },
  {
    icon: Shield,
    title: 'Enterprise Security',
    description: 'Bank-level encryption and security measures to protect your sensitive data.'
  },
  {
    icon: Users,
    title: 'Team Collaboration',
    description: 'Seamless collaboration tools for teams of any size across different departments.'
  },
  {
    icon: BarChart,
    title: 'Real-time Analytics',
    description: 'Get instant insights with comprehensive analytics and customizable dashboards.'
  },
  {
    icon: Cpu,
    title: 'Scalable Infrastructure',
    description: 'Auto-scaling cloud infrastructure that grows with your business needs.'
  }
];

const FeaturesSection = () => {
  return (
    <section id="features" className="py-24 relative">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Powerful Features for
            <span className="gradient-text block">Modern Teams</span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Everything you need to build, deploy, and scale AI-powered applications with confidence.
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div 
              key={index}
              className="glass-effect rounded-2xl p-8 hover:bg-white/10 transition-all duration-300 group animate-scale-in"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <feature.icon className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-xl font-semibold text-white mb-4">{feature.title}</h3>
              <p className="text-gray-300 leading-relaxed">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;
