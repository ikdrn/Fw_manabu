<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;

class CustomerController extends Controller
{
    public function index()
    {
        return response()->json([
            ['id' => 1, 'name' => 'Taro'],
        ]);
    }

    public function store(Request $request)
    {
        $validated = $request->validate(['name' => 'required|string']);
        return response()->json(['id' => 2, 'name' => $validated['name']], 201);
    }
}
