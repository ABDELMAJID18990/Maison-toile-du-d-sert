<?php

namespace Database\Seeders;

use App\Models\User;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use App\Models\Accommodation;
use App\Models\Activity;
use Illuminate\Support\Facades\Hash;

class DatabaseSeeder extends Seeder
{
    use WithoutModelEvents;

    /**
     * Seed the application's database.
     */
    public function run(): void
    {


        // 1. Créer un ADMIN (Pour tes tests)
        User::create([
            'name' => 'Admin System',
            'email' => 'admin@gmail.com',
            'password' => Hash::make('password'),
            'role' => 'admin',
        ]);

        // 2. Créer un CLIENT (Pour tester les réservations)
        User::create([
            'name' => 'Ahmed Client',
            'email' => 'client@gmail.com',
            'password' => Hash::make('password'),
            'role' => 'customer',
        ]);

        // 3. Créer des LOGEMENTS (Fake Data)
        Accommodation::create([
            'user_id' => 1, // Appartient à l'admin
            'title' => 'Tente Berbère Royale',
            'description' => 'Une expérience de luxe sous les étoiles avec tout le confort moderne.',
            'price_per_night' => 1200.00,
            'capacity' => 2,
            'image_url' => null, // Tu mettras une vraie image plus tard ou une URL placeholder
            'is_available' => true,
        ]);

        Accommodation::create([
            'user_id' => 1,
            'title' => 'Suite Oasis Familiale',
            'description' => 'Idéal pour les familles, vue imprenable sur les dunes.',
            'price_per_night' => 2500.00,
            'capacity' => 4,
            'image_url' => null,
            'is_available' => true,
        ]);

        Accommodation::create([
            'user_id' => 1,
            'title' => 'Bivouac Aventure',
            'description' => 'Pour les randonneurs qui cherchent l\'authenticité.',
            'price_per_night' => 500.00,
            'capacity' => 2,
            'image_url' => null,
            'is_available' => true,
        ]);

        // 4. Créer des ACTIVITÉS
        Activity::create([
            'user_id' => 1,
            'title' => 'Excursion 4x4 au coucher du soleil',
            'description' => 'Découvrez les dunes dorées avec nos guides experts.',
            'image_url' => null,
        ]);

        Activity::create([
            'user_id' => 1,
            'title' => 'Dîner Traditionnel & Musique Gnawa',
            'description' => 'Un repas inoubliable autour du feu.',
            'image_url' => null,
        ]);
    }
}
