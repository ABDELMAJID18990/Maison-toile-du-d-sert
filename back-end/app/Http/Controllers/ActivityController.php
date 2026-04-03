<?php

namespace App\Http\Controllers;

use App\Models\Activity;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;

class ActivityController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        $activities = Activity::latest()->get();

        return response()->json([
            'success' => true,
            'message' => 'Liste récupérée',
            'data'    => $activities
        ], 200);
    }



    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        // 1. SÉCURITÉ : Admin seulement

        if ($request->user()->role !== 'admin') {
            return response()->json(['success' => false,'message' => 'Action réservée aux administrateurs.'], 403);
        }


        $validatedData = $request->validate([
            'title' => 'required|string|max:255',
            'description' => 'required|string',
            'image_url' => 'required|image|mimes:jpg,jpeg,png,webp|max:24576',

        ]);

        if ($request->hasFile('image_url')) {

            $path = $request->file('image_url')->store('uploads', 'public');

            $validatedData['image_url'] = $path;
        }

        $validatedData['user_id'] = $request->user()->id;

        $activity = Activity::create($validatedData);

        return response()->json([
            'success' => true,
            'message' => 'Activité créée avec succès !',
            'data'    => $activity,
        ], 201);
    }

    /**
     * Display the specified resource.
     */
    public function show(Activity $activity)
    {
        return response()->json([
            'success' => true,
            'message' => 'Détail récupéré',
            'data'    => $activity
        ], 200);
    }



    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, Activity $activity)
    {
        // 1. SÉCURITÉ : Admin seulement
        if ($request->user()->role !== 'admin') {
            return response()->json(['success' => false,'message' => 'Action réservée aux administrateurs.'], 403);
        }



        $validatedData = $request->validate([
            'title' => 'sometimes|required|string|max:255',
            'description' => 'sometimes|required|string',
            'image_url' => 'sometimes|image|mimes:jpg,jpeg,png,webp|max:24576',

        ]);

        if ($request->hasFile('image_url')) {

            if ($activity->image_url && Storage::disk('public')->exists($activity->image_url)) {
                Storage::disk('public')->delete($activity->image_url);
            }

            $path = $request->file('image_url')->store('uploads', 'public');

            $validatedData['image_url'] = $path;
        }


        $activity->update($validatedData);

        return response()->json([
            'success' => true,
            'message' => 'Activité mise à jour avec succès',
            'data'    => $activity
        ], 200);
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(Request $request, Activity $activity)
    {
        if ($request->user()->role !== 'admin') {
            return response()->json(['success' => false,'message' => 'Action réservée aux administrateurs.'], 403);
        }

        // 2. NETTOYAGE : Supprimer l'image du serveur (CRUCIAL !)
        if ($activity->image_url && Storage::disk('public')->exists($activity->image_url)) {
            Storage::disk('public')->delete($activity->image_url);
        }

        $activity->delete();

        return response()->json([
            'success' => true,
            'message' => 'Activité supprimée avec succès.',
            'data'    => null // On renvoie null car il n'y a plus de données
        ], 200);
    }
}
