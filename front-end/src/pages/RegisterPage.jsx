import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { register } from "../features/auth/authSlice";
import Button from "../components/ui/Button";
import Input from "../components/ui/Input";
import image from "../../public/registre image.JPG"; 


const RegisterPage = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { status } = useSelector((state) => state.auth);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    password_confirmation: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (formData.password !== formData.password_confirmation) {
      return toast.error("Les mots de passe ne correspondent pas !");
    }

    try {
      await dispatch(register(formData)).unwrap();
      toast.success("Bienvenue parmi nous !");
      navigate("/");
    } catch (err) {
      toast.error(err.message || "Erreur lors de l'inscription");
    }
  };
  return (
    <div className="min-h-screen flex items-center justify-center bg-background font-sans pt-20 pb-10">
      <div className="relative flex flex-col m-6 space-y-8 bg-white shadow-2xl rounded-3xl md:flex-row-reverse md:space-y-0 w-full max-w-4xl ">
        {/* COLONNE Droite : Formulaire */}
        <div className="flex flex-col justify-center p-8 md:p-14 md:w-1/2">
          <div className="text-left mb-8">
            <h2 className="text-4xl font-serif font-bold text-dark">
              Créer un compte
            </h2>
            <p className="text-gray-500 mt-2">
              Rejoignez-nous pour préparer votre séjour dans le désert.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-dark mb-1">
                Nom complet
              </label>
              <Input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-dark mb-1">
                Adresse email
              </label>
              <Input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-dark mb-1">
                Mot de passe
              </label>
              <Input
                type="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-dark mb-1">
                Confirmer le mot de passe
              </label>
              <Input
                type="password"
                name="password_confirmation"
                value={formData.password_confirmation}
                onChange={handleChange}
                required
              />
            </div>

            <div className="pt-4">
                <Button type="submit" className="bg-primary w-full !py-3 !text-base" disabled={status === 'loading'}>
                {status === 'loading' ? 'Création en cours...' : 'S\'inscrire'}
                </Button>
            </div>

            <div className="text-center text-sm text-gray-500 mt-4">
              Déjà un compte ? <Link to="/login" className="font-bold text-primary hover:underline">Connectez-vous</Link>
            </div>
            
          </form>
        </div>

        {/* COLONNE Gauche : Image */}
        <div className="relative md:w-1/2 hidden md:block">
          <img
            src={image} 
            alt="Désert"
            className="w-full h-full object-cover rounded-l-3xl"
          />
        </div>
      </div>
    </div>
  );
};

export default RegisterPage;
