<?php

namespace App\Http\Controllers;

use App\Models\Accommodation;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;

class AccommodationController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        $accommodations = Accommodation::latest()->get();

        return response()->json([
            'success' => true,
            'message' => 'Liste des logements récupérée.',
            'data'    => $accommodations
        ], 200);
    }



    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {

        if ($request->user()->role !== 'admin') {
            return response()->json(['success' => false, 'message' => 'Action réservée aux administrateurs.'], 403);
        }


        $validatedData = $request->validate([
            'title' => 'required|string|max:255',
            'description' => 'required|string',
            'price_per_night' => 'required|numeric|min:0',
            'capacity' => 'required|integer|min:1',
            'image_url' => 'required|image|mimes:jpg,jpeg,png,webp,jfif,JPG|max:24576',
            'is_available' => 'boolean'

        ]);

        if ($request->hasFile('image_url')) {



            $path = $request->file('image_url')->store('uploads', 'public');

            $validatedData['image_url'] = $path;
        }

        $validatedData['user_id'] = $request->user()->id;

        $accommodation = Accommodation::create($validatedData);

        return response()->json([
            'success' => true,
            'message' => 'Logement créé avec succès !',
            'data'    => $accommodation,
        ], 201);
    }

    /**
     * Display the specified resource.
     */
    public function show(string $id)
    {
        $accommodation = Accommodation::findOrFail($id);

        // 1. On récupère les dates indisponibles (futures et non annulées)
        $bookedDates = $accommodation->bookings()
                        ->where('status', '!=', 'cancelled')
                        ->where('check_out_date', '>=', now())
                        ->get(['check_in_date', 'check_out_date']);

        // 2. On attache ces dates DANS l'objet du logement (c'est ça la bonne pratique)
        $accommodation->booked_dates = $bookedDates;

        return response()->json([
            'success' => true,
            'message' => 'Détail du logement récupéré.',
            'data'    => $accommodation
        ], 200);
    }



    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, Accommodation $accommodation)
    {

        if ($request->user()->role !== 'admin') {
            return response()->json(['success' => false, 'message' => 'Action réservée aux administrateurs.'], 403);
        }


        $validatedData = $request->validate([
            'title' => 'sometimes|required|string|max:255',
            'description' => 'sometimes|required|string',
            'price_per_night' => 'sometimes|required|numeric|min:0',
            'capacity' => 'sometimes|required|integer|min:1',
            // 'sometimes' veut dire : si ce champ est présent, alors il doit être une image.
            'image_url' => 'sometimes|image|mimes:jpg,jpeg,png,webp,PNG|max:24576',
            'is_available' => 'sometimes|boolean'

        ]);

        if ($request->hasFile('image_url')) {

            if ($accommodation->image_url && Storage::disk('public')->exists($accommodation->image_url)) {
                Storage::disk('public')->delete($accommodation->image_url);
            }

            $path = $request->file('image_url')->store('uploads', 'public');

            $validatedData['image_url'] = $path;
        }


        $accommodation->update($validatedData);

        return response()->json([
            'success' => true,
            'message' => 'Logement mis à jour avec succès.',
            'data'    => $accommodation
        ], 200);
    }


    /**
     * Remove the specified resource from storage.
     */

    public function destroy(Request $request, string $id)
    {

        if ($request->user()->role !== 'admin') {
            return response()->json(['success' => false, 'message' => 'Action réservée aux administrateurs.'], 403);
        }

        $accommodation = Accommodation::findOrFail($id);


        // 2. NETTOYAGE : Supprimer l'image du serveur (CRUCIAL !)
        if ($accommodation->image_url && Storage::disk('public')->exists($accommodation->image_url)) {
            Storage::disk('public')->delete($accommodation->image_url);
        }

        $accommodation->delete();

        return response()->json([
            'success' => true,
            'message' => 'Logement supprimé avec succès.',
            'data'    => null
        ], 200);
    }
}
