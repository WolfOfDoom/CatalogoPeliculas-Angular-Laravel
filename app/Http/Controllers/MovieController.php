<?php

namespace App\Http\Controllers;

use App\Models\Movie;
use Illuminate\Http\Request;
use Illuminate\Http\Response;

class MovieController extends Controller
{
    public function index() {
        return response()->json(Movie::all(), Response::HTTP_OK);
    }

    public function show(Movie $movie) {
        return response()->json($movie, Response::HTTP_OK);
    }

    public function store(Request $request) {
        $data = $request->validate([
            'title'    => ['required','string','max:255'],
            'synopsis' => ['required','string'],
            'year'     => ['required','integer','between:1888,2100'],
            'cover'    => ['required','string','max:255'],
        ]);
        $movie = Movie::create($data);
        return response()->json($movie, Response::HTTP_CREATED);
    }

    // PUT /api/movies/{movie}
    public function update(Request $request, Movie $movie) {
        // PUT: validación completa (todas las fields)
        $data = $request->validate([
            'title'    => ['required','string','max:255'],
            'synopsis' => ['required','string'],
            'year'     => ['required','integer','between:1888,2100'],
            'cover'    => ['required','string','max:255'],
        ]);

        $movie->update($data);

        return response()->json([
            'message' => 'Película actualizada correctamente',
            'data'    => $movie->fresh(),
        ], Response::HTTP_OK);
    }

    // DELETE /api/movies/{movie}
    public function destroy(Movie $movie) {
        $movie->delete();
        return response()->noContent(); // 204 sin body
    }
}
