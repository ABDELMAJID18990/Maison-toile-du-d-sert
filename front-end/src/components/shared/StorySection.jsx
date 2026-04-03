import storyImage from "../../../public/notre_histoire.JPG";

const StorySection = () => {
  return (
    <section className="py-24 bg-white font-sans">
      <div className="container mx-auto px-6 max-w-6xl">
        {/* Grille : 1 colonne sur mobile, 2 sur desktop */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          {/* --- COLONNE GAUCHE : L'Arche Marocaine --- */}
          <div className="relative px-8 md:px-12 lg:px-0">
            {/* L'astuce UI : La bordure dorée décalée derrière l'image */}
            <div className="absolute inset-0 border-2 border-primary/30 rounded-t-full rounded-b-[2.5rem] -z-10 translate-x-6 translate-y-6 md:translate-x-8 md:translate-y-8"></div>

            {/* L'Image Principale */}
            <img
              src={storyImage}
              alt="L'hospitalité de Maison Étoile"
              className="w-full h-[450px] md:h-[600px] object-cover rounded-t-full rounded-b-3xl shadow-2xl"
            />
          </div>

          {/* --- COLONNE DROITE : Le Storytelling --- */}
          <div className="flex flex-col justify-center">
            <div className="text-center md:text-left">
              <span className="text-primary font-bold tracking-[0.2em] uppercase text-sm mb-4 block">
                Notre Héritage
              </span>

              {/* Le Grand Titre */}
              <h2 className="text-4xl md:text-5xl font-serif text-dark leading-tight mb-8">
                Plus qu'une maison d'hôtes, une famille.
              </h2>
            </div>
            {/* Le Sur-titre */}

            {/* Le Texte */}
            <div className="space-y-6 text-gray-600 text-lg leading-relaxed font-light">
              <p>
                Depuis des générations, notre famille vit au rythme du soleil et
                du sable saharien. La Maison Étoile n'a pas été construite pour
                être un hôtel, mais comme une extension de notre propre foyer.
              </p>
              <p>
                Nous avons ouvert nos portes aux voyageurs du monde entier avec
                une seule promesse : vous faire vivre la véritable hospitalité
                berbère. Ici, le temps ralentit. Vous n'êtes pas un simple
                client, vous êtes notre invité.
              </p>
            </div>

            {/* La Signature */}
            <div className="mt-10 pt-8 border-t border-gray-100">
              <p className="text-4xl font-serif text-primary italic">
                Nourredine
              </p>
              <p className="text-sm text-gray-400 mt-2 uppercase tracking-widest font-bold">
                Votre Hôte
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default StorySection;
