<?php

namespace App\Http\Controllers;

use App\Enums\BookingStatus;
use App\Models\Accommodation;
use App\Models\Booking;
use Illuminate\Http\Request;
use Carbon\Carbon; // Indispensable pour gérer les dates et calculer la durée
use Illuminate\Validation\Rule; // Indispensable pour valider l'Enum

class BookingController extends Controller
{

    public function index(Request $request)
    {

        if ($request->user()->role !== 'admin') {
            return response()->json([
                'success' => false,
                'message' => 'Accès interdit. Réservé aux administrateurs.'
            ], 403);
        }

        $bookings = Booking::query()->with(['accommodation', 'user'])->latest()->get();

        return response()->json([
            'success' => true,
            'message' => 'Liste des réservations récupérée.',
            'count'   => $bookings->count(),
            'data'    => $bookings
        ], 200);
    }

    public function show(Request $request, Booking $booking)
    {

        if ($request->user()->id !== $booking->user_id && $request->user()->role !== 'admin') {
            return response()->json(['success' => false, 'message' => 'Accès interdit.'], 403);
        }

        $booking->load(['accommodation', 'user']);

        return response()->json([
            'success' => true,
            'message' => 'Détail de la réservation récupéré.',
            'data' => $booking
        ], 200);
    }


    public function store(Request $request)
    {

        $validated = $request->validate([
            'accommodation_id' => 'required|exists:accommodations,id',
            'check_in_date' => 'required|date|after_or_equal:today', // Pas de réservation dans le passé
            'check_out_date' => 'required|date|after:check_in_date', // Le départ doit être APRES l'arrivée
            // Les infos client sont obligatoires car c'est notre seul lien avec l'invité
            'client_name'      => 'required|string|max:255',
            'client_email'     => 'required|email|max:255',
            'client_phone'     => 'required|string|max:20',
            'special_requests' => 'nullable|string'
        ]);


        //  Récupérer le logement
        $accommodation = Accommodation::findOrFail($validated['accommodation_id']);

        // VÉRIFICATION CRITIQUE : Disponibilité
        // On utilise la fonction qu'on vient de créer dans le Modèle

        if (! $accommodation->isAvailable($validated['check_in_date'], $validated['check_out_date'])) {
            return response()->json([
                'success' => false,
                'message' => 'Désolé, ce logement n\'est pas disponible à ces dates.',
            ], 422);
        }

        // 4. Calcul Automatique du Prix Total
        // On utilise Carbon pour manipuler les dates
        $checkIn = Carbon::parse($validated['check_in_date']);
        $checkOut = Carbon::parse($validated['check_out_date']);

        // Calcul du nombre de nuits
        $nights = $checkIn->diffInDays($checkOut);

        // Sécurité : Minimum 1 nuit (même si la validation date le gère, double sécurité)
        if ($nights < 1) $nights = 1;

        $totalPrice = $nights * $accommodation->price_per_night;

        // 4. DETECTER L'UTILISATEUR
        // On demande à Sanctum : "Est-ce qu'il y a un token valide dans la requête ?"
        $user = $request->user('sanctum');
        $userId = $user ? $user->id : null;

        // 5. Création de la réservation
        $booking = Booking::create([
            'user_id' => $userId,  // Sera NULL pour un invité, ID pour un connecté
            'accommodation_id' => $accommodation->id,
            'check_in_date'    => $validated['check_in_date'],
            'check_out_date'   => $validated['check_out_date'],
            'total_price'      => $totalPrice,      // Calculé automatiquement, pas envoyé par le user !,
            'status' => BookingStatus::PENDING,     // Toujours "En attente" au début
            'client_name'      => $validated['client_name'],
            'client_email'     => $validated['client_email'],
            'client_phone'     => $validated['client_phone'],
            'special_requests' => $validated['special_requests'] ?? null,
        ]);

        return response()->json([
            'success'     => true,
            'message' => 'Réservation créée avec succès !',
            'total_price' => $totalPrice . ' MAD', // Petit bonus visuel
            'nights' => $nights,
            'is_guest' => $userId === null, // Petit info utile pour le front
            'data' => $booking
        ], 201);
    }

    // VOIR SES RÉSERVATIONS (Pour le client connecté)
    public function myBookings(Request $request)
    {
        $bookings = $request->user()->bookings()->with('accommodation')->latest()->get();



        return response()->json([
            'success' => true,
            'message' => 'Liste des réservations récupérée.',
            'data' => $bookings
        ], 200);
    }

    public function updateStatus(Request $request, Booking $booking)
    {

        if ($request->user()->role !== 'admin') {
            return response()->json(['success' => false, 'message' => 'Action non autorisée.'], 403);
        }

        $validated =  $request->validate([
            'status' => ['required', Rule::enum(BookingStatus::class)]
        ]);

        $statutActuel = $booking->status;


        if ($statutActuel === BookingStatus::CANCELLED || $statutActuel === BookingStatus::COMPLETED) {
            return response()->json([
                'success' => false,
                'message' => 'Impossible de modifier une réservation qui est déjà terminée ou annulée.'
            ], 422); // 422 = Erreur de logique métier
        }

        $booking->update([
            'status' => $validated['status'],
        ]);

        return response()->json([
            'success' => true,
            'message' => 'La réservation a été modifiée avec succès.',
            'data' => $booking
        ], 200);
    }

    public function cancel(Request $request, Booking $booking)
    {

        if ($request->user()->id !== $booking->user_id && $request->user()->role !== 'admin') {
            return response()->json(['success' => false, 'message' => 'Action non autorisée.'], 403);
        }

        if ($booking->status === BookingStatus::CANCELLED) {
            return response()->json(['success' => false, 'message' => 'Cette réservation est déjà annulée.'], 400);
        }

        $booking->update([
            'status' => BookingStatus::CANCELLED
        ]);

        return response()->json([
            'success' => true,
            'message' => 'La réservation a été annulée avec succès.',
            'data' => $booking
        ], 200);
    }
}
