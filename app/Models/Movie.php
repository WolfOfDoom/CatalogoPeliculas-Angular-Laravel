<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Str;

class Movie extends Model
{
    use HasFactory;

    protected $fillable = ['title','synopsis','year','cover'];

    // 👇 Esto hará que en el JSON salga `cover_url`
    protected $appends = ['cover_url'];

    public function getCoverUrlAttribute(): string
    {
        $cover = $this->cover;

        if (!$cover) {
            return url('/images/placeholder-poster.jpg'); // pon un placeholder si quieres
        }

        // Si ya es URL absoluta, devuélvela
        if (Str::startsWith($cover, ['http://', 'https://'])) {
            return $cover;
        }

        // Si empieza con '/', conviértelo a absoluto con APP_URL
        if (Str::startsWith($cover, ['/'])) {
            return url($cover);
        }

        // Si está en el disco 'public' (storage/app/public/...)
        if (Storage::disk('public')->exists($cover)) {
            return Storage::url($cover); // => /storage/tu/archivo.jpg
        }

        // Último intento: asume que es ruta “/storage/...”
        return url('/storage/'.$cover);
    }
}
