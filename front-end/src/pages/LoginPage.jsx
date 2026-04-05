import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { login } from "../features/auth/authSlice";
import toast from "react-hot-toast";
import { Link, useNavigate } from "react-router-dom";
import image from "../../public/login image.JPG";
import Button from "../components/ui/Button";
import Input from "../components/ui/Input";
const LoginPage = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { status, error } = useSelector((state) => state.auth);
  const [credentials, setCredentials] = useState({
    email: "",
    password: "",
  });
  const handleChange = (e) => {
    const { name, value } = e.target;
    setCredentials((prev) => ({ ...prev, [name]: value }));
  };
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const user = await dispatch(login(credentials)).unwrap();

      toast.success("Bienvenue dans votre oasis !");
      navigate("/");
    } catch (err) {
      toast.error(err.message || "Erreur de connexion");
    }
  };
  return (
    <div className="min-h-screen flex items-center justify-center bg-background font-sans">
      <div className="relative flex flex-col m-6 space-y-8 bg-white shadow-2xl rounded-3xl md:flex-row md:space-y-0 w-full max-w-4xl">
        {/* --- COLONNE DE GAUCHE (Image) --- */}
        <div className="relative md:w-1/2">
          <img
            src={image}
            alt="Image de la maison d'hôtes"
            className="w-full h-full hidden md:block object-cover rounded-l-3xl"
          />
          {/* On peut ajouter une div pour le logo en superposition si besoin */}
        </div>

        {/* --- COLONNE DE DROITE (Formulaire) --- */}
        <div className="flex flex-col justify-center p-8 md:p-14 md:w-1/2">
          <div className="text-left mb-8">
            <h2 className="text-4xl font-serif font-bold text-dark">
              Bienvenue
            </h2>
            <p className="text-gray-500 mt-2">
              Accédez à votre espace voyageur pour gérer vos séjours.
            </p>
          </div>
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-dark mb-1">
                Adresse email
              </label>
              <Input
                type="email"
                name="email"
                value={credentials.email}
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
                value={credentials.password}
                onChange={handleChange}
                required
              />
            </div>

            <Button
              type="submit"
              className="bg-primary w-full !py-3 !text-base" // Surcharge du style pour un bouton plus grand
              disabled={status === "loading"}
            >
              {status === "loading" ? "Connexion..." : "Se connecter"}
            </Button>

            <div className="text-center text-sm text-gray-500">
              Pas encore de compte ?{" "}
              <Link
                to="/register"
                className="font-bold text-primary hover:underline"
              >
                Inscrivez-vous
              </Link>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};
export default LoginPage;
