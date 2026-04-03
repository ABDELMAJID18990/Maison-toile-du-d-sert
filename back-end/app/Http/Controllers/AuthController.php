<?php

namespace App\Http\Controllers;

use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Hash;

class AuthController extends Controller
{
    public function login(Request $request)
    {
        $credentials = $request->validate([
            'email' => 'required|email',
            'password' => 'required|string'
        ]);

        if (!Auth::attempt($credentials)) {
            return response()->json([
                'success' => false,
                'message' => 'Identifiants invalides.',
                'data'    => null
            ], 401);
        }

        // La connexion a réussi. On récupère l'utilisateur.
        $user = $request->user();

        //  On génère le token Sanctum pour cet utilisateur.
        // 'auth_token' est juste un nom que tu donnes à ce token.
        $token = $user->createToken('auth_token')->plainTextToken;

        // On renvoie le token et les infos de l'utilisateur au Front-End
        return response()->json([
            'success' => true,
            'message' => 'Connexion réussie',
            'data' => [
                'user' => $user,
                'authToken' => $token
            ]
        ], 200);
    }

    public function register(Request $request)
    {
        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'email' => 'required|email|unique:users,email|max:255',
            'password' => 'required|string|min:8|confirmed'
        ]);

        $user = User::create([
            'name' => $validated['name'],
            'email' => $validated['email'],
            'password' => Hash::make($validated['password'])

        ]);

        $token = $user->createToken('auth_token')->plainTextToken;

        return response()->json([
             'success' => true,
            'message' => 'Inscription réussie ! Bienvenue.',
            'data'    => [
                'user' => $user,
                'authToken' => $token
            ]
        ], 201);
    }

    public function me(Request $request)
    {

        return response()->json([
            'success' => true,
            'message' => 'Profil récupéré.',
            'data' => $request->user()

        ], 200);
    }

    public function logout(Request $request)
    {

        $request->user()->currentAccessToken()->delete();

        return response()->json([
            'success' => true,
            'message' => 'Déconnexion réussie.',
            'data'    => null
        ], 200);
    }
}
