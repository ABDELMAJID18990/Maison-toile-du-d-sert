<?php

namespace App\Models;

use App\Enums\BookingStatus;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;

class Accommodation extends Model
{
    use HasFactory, SoftDeletes;

    protected $fillable = [
        'user_id',
        'title',
        'description',
        'price_per_night',
        'capacity',
        'image_url',
        'is_available',
    ];

    protected $casts = [
        'price_per_night' => 'float',
        'is_available' => 'boolean',
        'capacity' => 'integer',
    ];

    public function user()
    {
        return $this->belongsTo(User::class);
    }

    public function bookings()
    {
        return $this->hasMany(Booking::class);
    }

    public function isAvailable($checkIn, $checkOut)
    {

        // On cherche s'il existe UNE réservation (count) qui chevauche ces dates
        // ET qui n'est pas annulée (car une résa annulée libère la place)

        // Logique Senior : Une chambre est indisponible si une réservation existante "chevauche" les dates demandées.
        // La réservation existante commence AVANT la fin de la nouvelle demande.
        // ET la réservation existante finit APRÈS le début de la nouvelle demande.

        $conflits = $this->bookings()
            ->where('status', '!=', BookingStatus::CANCELLED)  // On ignore les annulées
            ->where(function ($query) use ($checkIn, $checkOut) {
                $query->where('check_in_date', '<', $checkOut)
                    ->where('check_out_date', '>', $checkIn);
            })
            ->count();

        // Si conflicts == 0, c'est libre (true). Sinon, c'est pris (false).
        return $conflits === 0;
    }
}
