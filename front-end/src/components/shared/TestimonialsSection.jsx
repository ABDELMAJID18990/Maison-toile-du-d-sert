import TestimonialCard from './TestimonialCard';

const testimonialsData = [
  {
    quote: "Une parenthèse enchantée. L'accueil de la famille était d'une chaleur inégalée. On se sent plus invité qu'un simple client. Magique.",
    author: "Claire & Thomas",
    origin: "Paris, France"
  },
  {
    quote: "The silence of the desert here is something you have to experience. The rooms are beautiful, clean, and the food is the best I've had in Morocco.",
    author: "David Smith",
    origin: "New York, USA"
  },
  {
    quote: "Wir haben die Kameltour bei Sonnenuntergang geliebt. Alles war perfekt organisiert. Ein unvergessliches Erlebnis, weit weg vom Massentourismus.",
    author: "Anna Schmidt",
    origin: "Berlin, Allemagne"
  }
];

const TestimonialsSection = () => {
  return (
    <section className="bg-background py-20">
      <div className="container mx-auto px-4">
        
        {/* 2. Le titre */}
        <div className="text-center mb-16">
          <span className="text-primary font-bold tracking-widest uppercase text-sm">Notre Livre d'Or</span>
          <h2 className="text-4xl font-serif text-dark mt-2">Ce que nos voyageurs disent</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">

          {
            testimonialsData.map((testimonial, index) => (
              <TestimonialCard
                key={index}
                quote={testimonial.quote}
                author={testimonial.author}
                origin={testimonial.origin}
              />
            ))
          }
          

        </div>

      </div>
    </section>
  )
}

export default TestimonialsSection