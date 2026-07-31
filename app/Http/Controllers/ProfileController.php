<?php

namespace App\Http\Controllers;

use App\Http\Requests\ProfileRequest;
use App\Models\Cours;
use App\Models\Offer;
use App\Models\Post;
use App\Models\User;

class ProfileController extends Controller
{
    public function update(ProfileRequest $request)
    {
        $user = auth()->user();
        $data = $request->validated();

        if ($request->hasFile('profile_photo')) {
            $filename = time().'.'.$request->file('profile_photo')->getClientOriginalExtension();
            $request->file('profile_photo')->move(public_path('image'), $filename);
            $data['profile_photo'] = $filename;
        }

        $user->update($data);

        return redirect()->back()->with('success', 'Profil mis à jour!');
    }

    public function UserProfile($id)
    {
        $user = User::findOrFail($id);
        $user->increment('vues');
        $posts = Post::where('user_id', $id)->count();
        $offers = Offer::where('user_id', $id)->count();
        $cours = Cours::where('user_id', $id)->count();

        return view('userProfile', compact('user', 'posts', 'offers', 'cours'));
    }
}
