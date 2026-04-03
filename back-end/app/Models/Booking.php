<?php

namespace App\Models;

use App\Enums\BookingStatus;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Booking extends Model
{
    use HasFactory;

    protected $fillable = [
        'user_id',
        'accommodation_id',
        'check_in_date',
        'check_out_date',
        'total_price',
        'status',
        // Informations pour les invités sans compte (Guest)
        'client_name',
        'client_email',
        'client_phone',
        'special_requests'
    ];

    protected $casts = [
        'check_in_date' => 'date',  // Retourne une instance Carbon
        'check_out_date' => 'date', // Pour pouvoir manipuler les dates facilement
        'total_price' => 'float',
        'status' => BookingStatus::class, // Liaison avec l'Enum créé plus haut
    ];

    public function user(){
        return $this->belongsTo(User::class)
                    ->withDefault([
                        'name' => 'Invité Anonyme'
                    ]);
    }

    public function accommodation(){
        return $this->belongsTo(Accommodation::class);
    }
}
