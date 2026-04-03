import { Quote } from 'lucide-react';

const TestimonialCard = ({ quote, author, origin }) => {
  return (
    <div className="relative bg-white p-8 rounded-3xl shadow-lg h-full flex flex-col overflow-hidden">
      {/* Icône de guillemets en arrière-plan */}
      <div className="absolute top-4 right-4 text-primary opacity-10">
        <Quote size={80} />
      </div>

      {/* Citation */}
      <blockquote className="relative z-10 flex-grow">
        <p className="text-dark font-serif text-lg leading-relaxed">
          "{quote}"
        </p>
      </blockquote>

      {/* Auteur */}
      <footer className="relative z-10 mt-auto pt-6">
        <p className="font-bold text-dark">{author}</p>
        <p className="text-sm text-gray-400">{origin}</p>
      </footer>
    </div>
  );
};

export default TestimonialCard;